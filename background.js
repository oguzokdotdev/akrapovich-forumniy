chrome.runtime.onMessage.addListener((message) => {
  if (message.action === 'openSetup') {
    chrome.tabs.create({
      url: chrome.runtime.getURL('setup/setup.html')
    });
  }
});
