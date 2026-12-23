# Tab Reloader

A Chrome and Edge extension (Manifest V3) that reloads tabs automatically, with a separate schedule for each tab.

## Features

- Reload a tab at a set interval, with optional random variation
- Skip a reload when the tab is active, the window is focused, the browser is offline, or the URL or title contains blocked words
- Limit reloads to certain times of day
- Restore jobs after a browser restart
- Keep the computer awake while a job is running
- Start jobs automatically for matching hostnames or URLs
- Stop reloading and sound an alarm when a text appears on, or disappears from, the page
- Play a sound or switch to the tab when the page content changes, repeating the sound until you stop it
- Show a countdown on the page or on the toolbar badge
- Scroll to the end, or run your own JavaScript, after each reload
- Reload all tabs, the current window, or the tabs to the left or right from the context menu or a keyboard shortcut

The interface is available in English, German, Russian, Swedish, Ukrainian, and Simplified and Traditional Chinese.

## Install from source

There is no build step.

1. Clone this repository.
2. Open `chrome://extensions` (or `edge://extensions`).
3. Turn on **Developer mode**.
4. Click **Load unpacked** and select the `extension` folder.

## Use

1. Open the tab you want to reload and click the Tab Reloader icon.
2. Enter a period as `hh:mm:ss`, or pick a preset.
3. Open the settings section to change when and how the tab reloads.
4. Click the start button. The toolbar badge shows how many jobs are running.

### Wait for a text

1. In the settings section, turn on **Stop and play the sound when this text**.
2. Choose **appears** or **disappears** and type the text. Upper and lower case are treated the same. All visible text is checked, including embedded frames, web components and form fields.
3. Start the job. It stops, and the sound plays, as soon as the condition is met. If it is already met, that happens right away.

The sound repeats until you click **Stop sound** in the popup or the right-click menu, use the shortcut you assigned, or close the tab. Turn off **Repeat the sound until I stop it** to play it once.

Chrome asks for access to the page and the sites embedded in it when you turn this on. Embedded sites added later are only checked if you allow access to all sites with the host permission button on the options page. Text drawn in images, videos, canvases or by CSS can't be read.

An error or sign-in page that loads in place of the real one also counts as the text disappearing.

### Keep the computer awake

Turn on **Keep the computer awake** in the settings section to prevent sleep while the job is running or its alarm is ringing. The screen stays on too, because many Windows computers go to sleep when it turns off. Closing a laptop's lid or choosing Sleep yourself still puts the computer to sleep.

### Shortcuts and limits

The shortest period is 5 seconds. Hold Shift while you click start to go down to 1 second.

In the popup, press `S` to start, `Esc` to stop, and `Ctrl`/`Cmd` + a number to choose a preset. You can assign browser-wide shortcuts at `chrome://extensions/shortcuts`.

## Permissions

| Permission | Used for |
| --- | --- |
| `storage` | Settings and jobs, kept on your device |
| `tabs`, `alarms`, `webNavigation`, `idle` | Scheduling reloads and tracking when pages finish loading |
| `contextMenus` | Right-click menu |
| `scripting` | Countdown, scrolling, change detection and custom code |
| `offscreen` | Playing alert sounds |
| `declarativeNetRequestWithHostAccess` | Removing a tab's Content Security Policy, only when you ask for it |
| `power` (optional) | Keeping the computer awake, requested only when you turn that on |
| Site access (optional) | Requested only when you turn on a feature that needs it |

## Credits and license

Tab Reloader is based on [Tab Reloader (page auto refresh)](https://github.com/james-fray/tab-reloader) 0.7.0 by James Fray. It is not affiliated with or endorsed by the original author. The help links in the extension open the original project's documentation.

Licensed under the [Mozilla Public License 2.0](LICENSE). See [NOTICE.md](extension/NOTICE.md) for attribution and third-party licenses.
