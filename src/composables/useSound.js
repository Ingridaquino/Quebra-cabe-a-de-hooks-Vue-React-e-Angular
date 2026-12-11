import { ref } from 'vue';
import { storage } from './storage.js';

// sons curtos gerados na hora com Web Audio (nenhum arquivo de áudio)
const enabled = ref(storage.get('hk-sound') !== '0');
let ctx = null;

const NOTES = {
  pick: [[660, 0.06]],
  place: [[520, 0.06], [780, 0.08]],
  remove: [[420, 0.07]],
  step: [[880, 0.04]],
  error: [[180, 0.18, 'sawtooth']],
  win: [[523, 0.1], [659, 0.1], [784, 0.1], [1047, 0.22]],
  lose: [[440, 0.12], [370, 0.12], [294, 0.22]],
};

function play(name) {
  if (!enabled.value || !NOTES[name]) return;
  try {
    ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    let t = ctx.currentTime;
    for (const [freq, dur, type = 'triangle'] of NOTES[name]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.12, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
      t += dur * 0.9;
    }
  } catch {
    // navegador sem áudio: segue em silêncio
  }
}

export function useSound() {
  function toggle() {
    enabled.value = !enabled.value;
    storage.set('hk-sound', enabled.value ? '1' : '0');
    if (enabled.value) play('place');
  }
  return { enabled, play, toggle };
}
