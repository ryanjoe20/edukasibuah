function playSound(namaBuah) {
  const audio = new Audio(`assets/audio/${namaBuah}.mp3`);
  audio.play();
}
