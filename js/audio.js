// Sonidos generados con Web Audio
let audioContext = null,
  isMuted = false;
export function getAudioContext() {
  if (!audioContext) {
    try {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (error) {
      audioContext = null;
    }
  }
  if (audioContext && audioContext.state === "suspended") audioContext.resume();
  return audioContext;
}
function playTone({
  startFrequency,
  endFrequency,
  duration,
  type = "sine",
  volume = 0.2,
  delay = 0,
}) {
  const audio = getAudioContext();
  if (!audio || isMuted) return;
  const startTime = audio.currentTime + delay;
  const oscillator = audio.createOscillator(),
    gainNode = audio.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(startFrequency, startTime);
  if (endFrequency)
    oscillator.frequency.exponentialRampToValueAtTime(
      endFrequency,
      startTime + duration,
    );
  gainNode.gain.setValueAtTime(volume, startTime);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  oscillator.connect(gainNode).connect(audio.destination);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.05);
}
function playNoise(duration, volume, cutoffFrequency = 700) {
  const audio = getAudioContext();
  if (!audio || isMuted) return;
  const sampleCount = Math.floor(audio.sampleRate * duration);
  const buffer = audio.createBuffer(1, sampleCount, audio.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < sampleCount; i++)
    samples[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
  const source = audio.createBufferSource();
  source.buffer = buffer;
  const filter = audio.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = cutoffFrequency;
  const gainNode = audio.createGain();
  gainNode.gain.value = volume;
  source.connect(filter).connect(gainNode).connect(audio.destination);
  source.start();
}
export const SOUNDS = {
  whistle: (duration) =>
    playTone({
      startFrequency: 1700,
      endFrequency: 420,
      duration,
      volume: 0.03,
    }),
  clonk: () => {
    playNoise(0.25, 0.4);
    playTone({
      startFrequency: 170,
      endFrequency: 45,
      duration: 0.3,
      type: "triangle",
      volume: 0.4,
    });
    playTone({
      startFrequency: 1250,
      endFrequency: 1180,
      duration: 0.5,
      type: "square",
      volume: 0.03,
    });
  },
  piano: () => {
    playNoise(0.2, 0.3);
    [196, 233, 277, 311, 370].forEach((frequency, index) =>
      playTone({
        startFrequency: frequency,
        duration: 0.9,
        type: "triangle",
        volume: 0.07,
        delay: index * 0.015,
      }),
    );
  },
  moo: () => {
    playNoise(0.2, 0.3);
    playTone({
      startFrequency: 190,
      endFrequency: 110,
      duration: 0.7,
      type: "sawtooth",
      volume: 0.08,
    });
  },
  bumm: () => {
    playNoise(0.4, 0.5, 400);
    playTone({
      startFrequency: 120,
      endFrequency: 35,
      duration: 0.45,
      type: "sine",
      volume: 0.5,
    });
  },
  quack: () => {
    playTone({
      startFrequency: 720,
      endFrequency: 360,
      duration: 0.11,
      type: "sawtooth",
      volume: 0.09,
    });
    playTone({
      startFrequency: 680,
      endFrequency: 330,
      duration: 0.11,
      type: "sawtooth",
      volume: 0.09,
      delay: 0.13,
    });
  },
  squash: () => {
    playNoise(0.35, 0.5);
    playTone({
      startFrequency: 420,
      endFrequency: 55,
      duration: 0.55,
      type: "square",
      volume: 0.12,
    });
  },
  accordion: (note) => {
    playTone({
      startFrequency: note ? 330 : 262,
      duration: 0.2,
      type: "sawtooth",
      volume: 0.045,
    });
    playTone({
      startFrequency: note ? 392 : 330,
      duration: 0.2,
      type: "sawtooth",
      volume: 0.035,
    });
  },
  start: () =>
    [262, 330, 392, 523].forEach((frequency, index) =>
      playTone({
        startFrequency: frequency,
        duration: 0.15,
        type: "square",
        volume: 0.06,
        delay: index * 0.08,
      }),
    ),
  levelUp: () =>
    [523, 659, 784].forEach((frequency, index) =>
      playTone({
        startFrequency: frequency,
        duration: 0.14,
        type: "square",
        volume: 0.05,
        delay: index * 0.07,
      }),
    ),
  over: () =>
    [392, 330, 262, 175].forEach((frequency, index) =>
      playTone({
        startFrequency: frequency,
        endFrequency: frequency * 0.96,
        duration: 0.32,
        type: "triangle",
        volume: 0.15,
        delay: index * 0.26,
      }),
    ),
};

export function toggleMute() {
  isMuted = !isMuted;
  return isMuted;
}
