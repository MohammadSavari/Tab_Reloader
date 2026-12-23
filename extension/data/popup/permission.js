/* global tab, api, startup */

// hosts of the embedded frames; collected early since a permission request needs a fresh user action
let frames = [];
startup.push(() => chrome.webNavigation.getAllFrames({
  tabId: tab.id
}).then(list => {
  const hosts = (list || []).filter(f => /^https?:/.test(f.url)).map(f => new URL(f.url).hostname);
  frames = [...new Set(hosts)].map(host => '*://' + host + '/');
}).catch(e => console.warn('Cannot list the frames', e)));

// request permission
document.addEventListener('change', async e => {
  if (e.target.checked && e.target.dataset.permission === 'power') {
    const granted = await api.permissions.request({
      permissions: ['power']
    });
    if (granted !== true) {
      e.target.checked = false;
    }
  }
  if (e.target.checked && e.target.dataset.permission === 'true') {
    const url = tab.url;
    // the text might be inside an embedded frame
    const extra = e.target.id === 'text-watch' ? frames : [];

    try {
      if (tab.url.startsWith('http')) {
        let origin = url.replace(/^https*/, '*');
        try {
          origin = '*://' + (new URL(tab.url)).hostname + '/';
        }
        catch (e) {}

        const granted = await api.permissions.request({
          origins: [origin, ...extra]
        });
        if (granted !== true) {
          throw Error('NOT_GRANTED');
        }
      }
      else {
        const granted = await api.permissions.request({
          origins: [url, ...extra]
        });
        if (granted !== true) {
          throw Error('NOT_GRANTED');
        }
      }
    }
    catch (ee) {
      console.error(ee);
      setTimeout(() => e.target.checked = false, 500);
    }
  }
});
