/* watch the page for a text that appears or disappears. Runs in the top frame after "tf.js" */
{
  // only keep one watcher per page
  if (self.unwatch) {
    self.unwatch();
  }

  const {mode, text, grace} = self.watch;

  let id;
  let missing = 0;
  let active = true;

  const observe = request => {
    if (request.method === 'kill-counter') {
      self.unwatch();
    }
  };
  self.unwatch = () => {
    active = false;
    clearTimeout(id);
    chrome.runtime.onMessage.removeListener(observe);
  };

  const check = async () => {
    let r = self.findText(text);
    // the top frame cannot read the other frames
    if (r.found === false && r.frames) {
      r = await chrome.runtime.sendMessage({
        method: 'find-text',
        text
      }).catch(() => null);
    }
    if (active === false) {
      return;
    }

    let matched = false;
    if (r) {
      if (mode === 'disappear') {
        // the text might be added late. Wait for the page to settle
        if (r.found || r.ready === false) {
          missing = 0;
        }
        else {
          missing = missing || Date.now();
          matched = Date.now() - missing >= grace;
        }
      }
      else {
        matched = r.found;
      }
    }

    if (matched) {
      self.unwatch();
      chrome.runtime.sendMessage({
        method: 'text-matched'
      });
    }
    else {
      id = setTimeout(check, 1000);
    }
  };

  chrome.runtime.onMessage.addListener(observe);
  check();
}
