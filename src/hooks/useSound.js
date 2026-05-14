import clickSrc from "../assets/sfx/soft-click-button.mp3";
import revealSrc from "../assets/sfx/reveal.wav";
import endsceneSrc from "../assets/sfx/endscene.mp3";

const SOURCES = {
  click: clickSrc,
  reveal: revealSrc,
  endscene: endsceneSrc,
};

const audioCache = {};

function getAudio(name) {
  if (!audioCache[name]) {
    const a = new Audio(SOURCES[name]);
    a.preload = "auto";
    audioCache[name] = a;
  }
  return audioCache[name];
}

export function playSound(name, { volume = 1, loop = false } = {}) {
  const audio = getAudio(name);
  if (!audio) return;
  audio.volume = volume;
  audio.loop = loop;
  audio.currentTime = 0;
  audio.play().catch(() => {});
}

export function stopSound(name) {
  const audio = audioCache[name];
  if (!audio) return;
  audio.pause();
  audio.currentTime = 0;
}