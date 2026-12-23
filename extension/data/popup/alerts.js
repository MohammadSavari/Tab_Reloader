/* global api */

/* list the tabs with a repeating sound */
{
  const update = (alerts = []) => {
    document.getElementById('alert').hidden = alerts.length === 0;
    document.getElementById('alert-tabs').replaceChildren(...alerts.map(o => {
      const span = document.createElement('span');
      span.textContent = span.title = o.title;
      span.onclick = () => api.tabs.activate(o.tabId).then(() => window.close());
      return span;
    }));
  };
  chrome.storage.session.get({
    alerts: []
  }).then(prefs => update(prefs.alerts));
  chrome.storage.session.onChanged.addListener(ps => ps.alerts && update(ps.alerts.newValue));

  document.getElementById('stop-sound').onclick = () => api.post.bg({
    method: 'stop-sound'
  }, () => chrome.runtime.lastError);
}
