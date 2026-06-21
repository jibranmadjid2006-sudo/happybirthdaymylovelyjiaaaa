import clickSrc from '../assets/mouse-click.mp3';

const clickAudio = new Audio(clickSrc);

export function playClickSound() {
  try {
    clickAudio.currentTime = 0;
    clickAudio.play().catch(() => {});
  } catch (_) {}
}
