<p align="center">
  <img src="tools/icon-1024.png" width="112" alt="Float icon">
</p>

<h1 align="center">Float</h1>

<p align="center">Picture-in-Picture for any web video in Safari on macOS, iOS and iPadOS.</p>

---

Many sites hide or block Safari's built-in Picture-in-Picture. Float brings it back with one click or keystroke.

## Features

- **One click.** Tap the Float icon in Safari's toolbar to float the video. Tap again to bring it back.
- **Keyboard shortcut.** Press **⌥⇧P** (Option-Shift-P). It does nothing while you're typing in a text field.
- **Works where PiP is blocked.** Removes the `disablePictureInPicture` opt-out used by YouTube, Netflix and others.
- **Picks the right video.** Prefers the one that's playing, visible and largest, so ads and thumbnails are skipped. Also finds videos inside embedded iframes and shadow DOM.
- **Private.** No network requests, no storage, no analytics. It only runs when you ask it to.
- **10 languages.** English, Spanish, French, German, Italian, Brazilian Portuguese, Japanese, Korean, Simplified Chinese and Hindi.
- **Tiny.** About 4 KB of plain JavaScript, with no dependencies.

## Project layout

```
float/
├── extension/                 The web extension (edit this; Xcode references it directly)
│   ├── manifest.json          Manifest V3
│   ├── background.js          Relays toolbar clicks to the page
│   ├── content.js             Finds the video and toggles PiP; handles ⌥⇧P
│   ├── _locales/<lang>/       Localized name, description, tooltip
│   └── images/                Extension and toolbar icons
├── Float/
│   ├── Float.xcodeproj        macOS + iOS/iPadOS apps that ship the extension
│   └── Shared (App)/Resources Setup screen shown when the app is opened (localized)
└── tools/
    ├── icons.swift            Regenerates the icons: swift tools/icons.swift extension/images
    └── icon-1024.png          App Store / app icon source
```

## Build and run

Requires Xcode 15 or later and an Apple developer team for device builds.

1. Open `Float/Float.xcodeproj`.
2. Choose the **Float (macOS)** or **Float (iOS)** scheme and press ⌘R.

### macOS

1. In Safari, turn on **Settings → Advanced → Show features for web developers**, then **Settings → Developer → Allow unsigned extensions**. This resets every time you quit Safari. You only need it for local builds that aren't signed for distribution.
2. Turn on Float in **Safari → Settings → Extensions** and set website access to **Always Allow on Every Website**.

### iOS / iPadOS

1. Run on a simulator or device. Devices need Developer Mode turned on.
2. Go to **Settings → Apps → Safari → Extensions → Float**, turn it on and allow it on all websites.
3. In Safari, play a video, tap the extensions button in the address bar, then tap **Float**.

DRM-protected services (Netflix, Prime Video, Hulu) generally won't play in the Simulator. Test those on a real device or on a Mac.

## How it works

```
toolbar click ─► background.js ─► tabs.sendMessage ─► content.js in every frame
⌥⇧P keydown ───────────────────────────────────────► content.js (forwards to child iframes if needed)

content.js: find <video>s → score (visible area × playing × has sound) → best one
            → remove disablePictureInPicture → webkitSetPresentationMode("picture-in-picture")
```

Safari's `webkitSetPresentationMode` is used instead of the standard `requestPictureInPicture()`. It works on every Apple platform and is more forgiving about user-gesture requirements when triggered from an extension.

## Debugging

- **Background script:** Safari → Develop → Web Extension Background Content → Float.
- **Content script:** open the page's Web Inspector (⌥⌘I).
- After editing files in `extension/`, rebuild. On macOS, also turn Float off and on again in Safari Settings.

## Privacy

Float needs website access only so it can find the video on the page you're watching and listen for ⌥⇧P. It makes no network requests, stores nothing and collects nothing.
