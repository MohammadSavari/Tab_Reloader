const args = new URLSearchParams(location.search);

const audio = new Audio(args.get('src'));
audio.volume = Number(args.get('volume'));

if (args.get('repeat') === 'true') {
  audio.loop = true;
  // never stay silent because of a broken custom sound
  audio.onerror = () => {
    audio.onerror = null;
    audio.src = '1.mp3';
    audio.play();
  };
}
else {
  audio.onerror = audio.onended = () => chrome.runtime.sendMessage({
    method: 'close-document'
  });
}
audio.play();
