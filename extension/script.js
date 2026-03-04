function main() {
  const skipBtn = document.querySelector('.skip-btn');
  skipBtn.addEventListener('click', async () => {
    const [tab] = await chrome.tabs.query({ active: true });

    await chrome.tabs.sendMessage(tab.id, { action: 'skip' });
  });
}

main();