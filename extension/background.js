// Toolbar click → ask every frame in the tab to toggle PiP on its best video.
browser.action.onClicked.addListener((tab) => {
  if (tab && tab.id != null) {
    browser.tabs.sendMessage(tab.id, { cmd: "toggle-pip" }).catch(() => {});
  }
});
