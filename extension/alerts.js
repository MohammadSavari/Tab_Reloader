/* global api */

/* sounds that repeat until the user stops them */
const alerts = {
  queue: Promise.resolve()
};

// run tasks one by one; only one offscreen document can exist at a time
alerts.run = c => {
  alerts.queue = alerts.queue.then(c).catch(e => console.error('[alerts]', e));
  return alerts.queue;
};

alerts.list = () => chrome.storage.session.get({
  alerts: []
}).then(prefs => prefs.alerts);

alerts.close = () => chrome.offscreen.closeDocument().catch(() => {});

alerts.add = (tab, src, volume = 1, awake = false) => alerts.run(async () => {
  const list = (await alerts.list()).filter(o => o.tabId !== tab.id);
  list.push({
    tabId: tab.id,
    title: tab.title || tab.url,
    awake
  });
  await chrome.storage.session.set({alerts: list});
  api.power.sync();
  api.button.badge('!', tab.id);

  const documents = await chrome.runtime.getContexts({
    contextTypes: ['OFFSCREEN_DOCUMENT']
  });
  if (documents.some(d => d.documentUrl.includes('repeat=true'))) {
    return;
  }
  await alerts.close();

  const args = new URLSearchParams({src, volume, repeat: true});
  await chrome.offscreen.createDocument({
    url: '/data/sounds/play.html?' + args.toString(),
    reasons: ['AUDIO_PLAYBACK'],
    justification: 'repeat an alert until the user stops it'
  });
});

// stop the alert of a single tab, or all alerts when there is no id
alerts.stop = tabId => alerts.run(async () => {
  const list = await alerts.list();
  const remaining = tabId === undefined ? [] : list.filter(o => o.tabId !== tabId);
  if (remaining.length === list.length) {
    return;
  }
  await chrome.storage.session.set({alerts: remaining});
  api.power.sync();
  for (const o of list) {
    if (remaining.includes(o) === false && await api.tabs.get(o.tabId)) {
      api.button.badge('', o.tabId);
    }
  }
  if (remaining.length === 0) {
    await alerts.close();
  }
});

// a sound that plays once is over
alerts.ended = () => alerts.run(async () => {
  if ((await alerts.list()).length === 0) {
    await alerts.close();
  }
});

api.tabs.removed(tabId => alerts.stop(tabId));
