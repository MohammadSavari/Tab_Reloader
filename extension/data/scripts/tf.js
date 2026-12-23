// find a text in this frame: page content, web components and form fields
self.findText = text => {
  const clean = s => s.replace(/\s+/g, ' ').trim().toLowerCase();
  const key = clean(text);
  const visible = e => e.checkVisibility({visibilityProperty: true});
  const has = s => Boolean(s) && clean(s).includes(key);

  const fields = 'input:not([type=password], [type=hidden], [type=checkbox], [type=radio]), textarea';

  const result = {
    found: has(document.body?.innerText),
    ready: document.readyState === 'complete',
    frames: false
  };

  const search = root => {
    for (const e of root.querySelectorAll('*')) {
      if (result.found) {
        return;
      }
      if (e.matches('iframe, frame, object, embed')) {
        result.frames = true;
      }
      else if (e.matches(fields)) {
        result.found = has(e.value || e.placeholder) && visible(e);
      }
      // only custom elements are checked for closed roots
      const shadow = e.shadowRoot ||
        (e.localName.includes('-') && e instanceof HTMLElement && chrome.dom.openOrClosedShadowRoot(e));
      if (shadow) {
        // "innerText" does not include the content of shadow roots
        if (visible(e) || getComputedStyle(e).display === 'contents') {
          result.found ||= [...shadow.childNodes].some(n => {
            if (n.nodeType === Node.TEXT_NODE) {
              return has(n.data);
            }
            return n instanceof HTMLElement && has(n.innerText) &&
              (visible(n) || getComputedStyle(n).display === 'contents');
          });
        }
        search(shadow);
      }
    }
  };
  search(document);

  return result;
};
