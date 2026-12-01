// Float: finds the most relevant video in this frame and toggles Picture-in-Picture.
// Does nothing until you click the toolbar icon or press ⌥⇧P. No network, no storage.

const PIP = "picture-in-picture";
const MIN_AREA = 80 * 60; // ignore tiny, hidden or off-screen videos

const isPiP = (v) =>
  v.webkitPresentationMode === PIP || document.pictureInPictureElement === v;

// <video> elements in this frame, including inside open shadow roots.
function findVideos(root = document, out = []) {
  out.push(...root.querySelectorAll("video"));
  if (out.length) return out;
  for (const el of root.querySelectorAll("*")) {
    if (el.shadowRoot) findVideos(el.shadowRoot, out);
  }
  return out;
}

// Visible area, boosted for videos that are playing or have sound.
function score(v) {
  if (v.readyState === 0 && !v.currentSrc) return 0;
  const r = v.getBoundingClientRect();
  const w = Math.min(r.right, innerWidth) - Math.max(r.left, 0);
  const h = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
  const area = w > 0 && h > 0 ? w * h : 0;
  if (area < MIN_AREA) return 0;
  const playing = !v.paused && !v.ended;
  return area * (playing ? 4 : 1) * (v.muted ? 1 : 1.5);
}

function setPiP(v, on) {
  if (on) {
    // YouTube, Netflix and others opt out of PiP; undo that.
    v.removeAttribute("disablePictureInPicture");
    v.disablePictureInPicture = false;
  }
  if (typeof v.webkitSetPresentationMode === "function") {
    v.webkitSetPresentationMode(on ? PIP : "inline"); // Safari on macOS, iOS, iPadOS
  } else if (on) {
    v.requestPictureInPicture?.().catch(() => {});
  } else {
    document.exitPictureInPicture?.().catch(() => {});
  }
}

function toggle() {
  const videos = findVideos();
  const active = videos.find(isPiP);
  if (active) return setPiP(active, false);

  let best = null;
  let bestScore = 0;
  for (const v of videos) {
    const s = score(v);
    if (s > bestScore) [best, bestScore] = [v, s];
  }
  if (best) setPiP(best, true);
}

// Toggle here if this frame has a video, otherwise pass the request down to
// child frames (embedded players such as a YouTube iframe in a blog post).
function toggleHereOrChildren() {
  if (findVideos().length) return toggle();
  for (let i = 0; i < frames.length; i++) {
    try { frames[i].postMessage({ float: "toggle" }, "*"); } catch {}
  }
}

// Toolbar icon (relayed to every frame by background.js).
browser.runtime.onMessage.addListener((msg) => {
  if (msg?.cmd === "toggle-pip") toggle();
});

// Keyboard shortcut: ⌥⇧P (Option-Shift-P / Alt-Shift-P).
addEventListener("keydown", (e) => {
  if (!(e.altKey && e.shiftKey && !e.metaKey && !e.ctrlKey && e.code === "KeyP")) return;
  const t = e.target;
  if (t?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t?.tagName)) return;
  e.preventDefault();
  e.stopPropagation();
  toggleHereOrChildren();
}, true);

// Shortcut forwarded from the parent frame. Only the direct parent is trusted.
addEventListener("message", (e) => {
  if (e.source === parent && parent !== window && e.data?.float === "toggle") {
    toggleHereOrChildren();
  }
});
