# Tab Reloader

A Chrome and Edge extension (Manifest V3) that reloads tabs automatically, with a separate schedule for each tab.

## Features

- Reload a tab at a set interval, with optional random variation
- Skip a reload when the tab is active, the window is focused, the browser is offline, or the URL or title contains blocked words
- Limit reloads to certain times of day
- Restore jobs after a browser restart
- Start jobs automatically for matching hostnames or URLs
- Play a sound or switch to the tab when the page content changes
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
| Site access (optional) | Requested only when you turn on a feature that needs it |

## Credits and license

Tab Reloader is based on [Tab Reloader (page auto refresh)](https://github.com/james-fray/tab-reloader) 0.7.0 by James Fray. It is not affiliated with or endorsed by the original author. The help links in the extension open the original project's documentation.

Licensed under the [Mozilla Public License 2.0](LICENSE). See [NOTICE.md](extension/NOTICE.md) for attribution and third-party licenses.
