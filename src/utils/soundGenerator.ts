import * as Tone from 'tone';
import { Sound } from '@/types';
import { initializeMasterEQ } from './eq';

/**
 * Generates a 2-second audio buffer for testing
 * Creates different sounds based on sound category
 */
export async function generateTestSound(sound: Sound): Promise<Tone.Player> {
  const sampleRate = Tone.context.sampleRate;
  const duration = 2; // 2 seconds
  const bufferLength = sampleRate * duration;
  const buffer = Tone.context.createBuffer(1, bufferLength, sampleRate);
  const data = buffer.getChannelData(0);

  // Generate different patterns based on sound category
  switch (sound.id) {
    case 'kick':
      generateKick(data, bufferLength, sampleRate);
      break;
    case 'snare':
      generateSnare(data, bufferLength, sampleRate);
      break;
    case 'hihat':
      generateHiHat(data, bufferLength, sampleRate);
      break;
    case 'bass1':
      generateBass1(data, bufferLength, sampleRate);
      break;
    case 'bass2':
      generateBass2(data, bufferLength, sampleRate);
      break;
    case 'bass3':
      generateBass3(data, bufferLength, sampleRate);
      break;
    case 'synth1':
      generateSynth(data, bufferLength, sampleRate);
      break;
    case 'piano':
      generatePiano(data, bufferLength, sampleRate);
      break;
    case 'vocal1':
      generateVocal1(data, bufferLength, sampleRate);
      break;
    case 'vocal2':
      generateVocal2(data, bufferLength, sampleRate);
      break;
    default:
      generateDefault(data, bufferLength, sampleRate);
  }

  // Create player from buffer and route through EQ
  const masterEQ = initializeMasterEQ();
  const player = new Tone.Player(buffer).connect(masterEQ);
  player.loop = true;
  player.loopStart = 0;
  player.loopEnd = duration;
  player.volume.value = -6;

  return player;
}

// Kick drum - low frequency thump
function generateKick(data: Float32Array, length: number, sampleRate: number) {
  const freq = 60; // Low frequency
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const envelope = Math.exp(-t * 5); // Fast decay
    const phase = (t * freq * 2 * Math.PI) % (2 * Math.PI);
    data[i] = Math.sin(phase) * envelope * 0.3;
  }
}

// Snare - white noise with envelope
function generateSnare(data: Float32Array, length: number, sampleRate: number) {
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const envelope = Math.exp(-t * 8);
    const noise = (Math.random() * 2 - 1) * envelope;
    // Add some tone
    const tone = Math.sin(t * 200 * 2 * Math.PI) * envelope * 0.2;
    data[i] = (noise + tone) * 0.3;
  }
}

// Hi-hat - high frequency noise
function generateHiHat(data: Float32Array, length: number, sampleRate: number) {
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const envelope = Math.exp(-t * 10);
    const noise = (Math.random() * 2 - 1) * envelope;
    // High frequency filter effect
    const highFreq = Math.sin(t * 8000 * 2 * Math.PI) * envelope * 0.1;
    data[i] = (noise * 0.7 + highFreq) * 0.2;
  }
}

// Bass 1 - simple bassline
function generateBass1(data: Float32Array, length: number, sampleRate: number) {
  const freq = 80; // Low bass frequency
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const phase = (t * freq * 2 * Math.PI) % (2 * Math.PI);
    // Square wave for bass
    const square = Math.sign(Math.sin(phase));
    data[i] = square * 0.2;
  }
}

// Bass 2 - melodic bass
function generateBass2(data: Float32Array, length: number, sampleRate: number) {
  const notes = [80, 100, 120, 100]; // Simple pattern
  const noteDuration = length / 4;
  for (let i = 0; i < length; i++) {
    const noteIndex = Math.floor(i / noteDuration);
    const freq = notes[noteIndex % notes.length];
    const t = (i % noteDuration) / sampleRate;
    const phase = (t * freq * 2 * Math.PI) % (2 * Math.PI);
    const envelope = Math.exp(-t * 2);
    data[i] = Math.sin(phase) * envelope * 0.15;
  }
}

// Bass 3 - sub bass
function generateBass3(data: Float32Array, length: number, sampleRate: number) {
  const freq = 40; // Very low
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const phase = (t * freq * 2 * Math.PI) % (2 * Math.PI);
    data[i] = Math.sin(phase) * 0.2;
  }
}

// Synth - bright melody
function generateSynth(data: Float32Array, length: number, sampleRate: number) {
  const notes = [440, 523, 659, 523]; // C major scale
  const noteDuration = length / 4;
  for (let i = 0; i < length; i++) {
    const noteIndex = Math.floor(i / noteDuration);
    const freq = notes[noteIndex % notes.length];
    const t = (i % noteDuration) / sampleRate;
    const phase = (t * freq * 2 * Math.PI) % (2 * Math.PI);
    // Add some harmonics
    const fundamental = Math.sin(phase);
    const harmonic = Math.sin(phase * 2) * 0.3;
    data[i] = (fundamental + harmonic) * 0.15;
  }
}

// Piano - chord progression
function generatePiano(data: Float32Array, length: number, sampleRate: number) {
  const chords = [
    [261.63, 329.63, 392.00], // C major
    [293.66, 369.99, 440.00], // D minor
    [329.63, 415.30, 493.88], // E minor
    [261.63, 329.63, 392.00], // C major
  ];
  const chordDuration = length / 4;
  for (let i = 0; i < length; i++) {
    const chordIndex = Math.floor(i / chordDuration);
    const chord = chords[chordIndex % chords.length];
    const t = (i % chordDuration) / sampleRate;
    let sum = 0;
    chord.forEach((freq) => {
      const phase = (t * freq * 2 * Math.PI) % (2 * Math.PI);
      const envelope = Math.exp(-t * 1.5);
      sum += Math.sin(phase) * envelope;
    });
    data[i] = (sum / chord.length) * 0.12;
  }
}

// Vocal 1 - simple melody
function generateVocal1(data: Float32Array, length: number, sampleRate: number) {
  const notes = [440, 523, 659, 523, 440]; // Simple melody
  const noteDuration = length / 5;
  for (let i = 0; i < length; i++) {
    const noteIndex = Math.floor(i / noteDuration);
    const freq = notes[noteIndex % notes.length];
    const t = (i % noteDuration) / sampleRate;
    const phase = (t * freq * 2 * Math.PI) % (2 * Math.PI);
    const envelope = Math.exp(-t * 1.2);
    // Add vibrato
    const vibrato = Math.sin(t * 5 * 2 * Math.PI) * 0.02;
    data[i] = Math.sin(phase + vibrato) * envelope * 0.1;
  }
}

// Vocal 2 - harmony
function generateVocal2(data: Float32Array, length: number, sampleRate: number) {
  const notes = [523, 659, 784, 659, 523]; // Higher harmony
  const noteDuration = length / 5;
  for (let i = 0; i < length; i++) {
    const noteIndex = Math.floor(i / noteDuration);
    const freq = notes[noteIndex % notes.length];
    const t = (i % noteDuration) / sampleRate;
    const phase = (t * freq * 2 * Math.PI) % (2 * Math.PI);
    const envelope = Math.exp(-t * 1.2);
    data[i] = Math.sin(phase) * envelope * 0.1;
  }
}

// Default - simple tone
function generateDefault(data: Float32Array, length: number, sampleRate: number) {
  const freq = 440;
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const phase = (t * freq * 2 * Math.PI) % (2 * Math.PI);
    data[i] = Math.sin(phase) * 0.1;
  }
}
