import { Sound } from '@/types';

export const SOUNDS: Sound[] = [
  // DRUMS (3 sounds)
  {
    id: 'kick',
    name: 'Kick',
    category: 'drums',
    icon: '🥁',
    file: '/sounds/drum.wav', // Using user's drum.wav file
    color: '#FF6B9D',
  },
  {
    id: 'snare',
    name: 'Snare',
    category: 'drums',
    icon: '🎵',
    file: '/sounds/drum.wav', // Using user's drum.wav file (can be replaced with separate files)
    color: '#FF6B9D',
  },
  {
    id: 'hihat',
    name: 'Hi-Hat',
    category: 'drums',
    icon: '✨',
    file: '/sounds/drum.wav', // Using user's drum.wav file (can be replaced with separate files)
    color: '#FF6B9D',
  },
  // BASS (3 sounds)
  {
    id: 'bass1',
    name: 'Bass 1',
    category: 'bass',
    icon: '🎸',
    file: '/sounds/bass.wav', // Using user's bass.wav file
    color: '#4ECDC4',
  },
  {
    id: 'bass2',
    name: 'Bass 2',
    category: 'bass',
    icon: '🎹',
    file: '/sounds/bass.wav', // Using user's bass.wav file (can be replaced with separate files)
    color: '#4ECDC4',
  },
  {
    id: 'bass3',
    name: 'Bass 3',
    category: 'bass',
    icon: '🔊',
    file: '/sounds/bass.wav', // Using user's bass.wav file (can be replaced with separate files)
    color: '#4ECDC4',
  },
  // MELODY (2 sounds)
  {
    id: 'synth1',
    name: 'Synth',
    category: 'melody',
    icon: '🎹',
    file: '/sounds/bass.wav', // Using user's bass.wav file (can be replaced with separate files)
    color: '#95E1D3',
  },
  {
    id: 'piano',
    name: 'Piano',
    category: 'melody',
    icon: '🎼',
    file: '/sounds/bass.wav', // Using user's bass.wav file (can be replaced with separate files)
    color: '#95E1D3',
  },
  // VOCAL (2 sounds)
  {
    id: 'vocal1',
    name: 'Vocals',
    category: 'vocal',
    icon: '🎤',
    file: '/sounds/drum.wav', // Using user's drum.wav file (can be replaced with separate files)
    color: '#F38181',
  },
  {
    id: 'vocal2',
    name: 'Harmony',
    category: 'vocal',
    icon: '🎶',
    file: '/sounds/drum.wav', // Using user's drum.wav file (can be replaced with separate files)
    color: '#F38181',
  },
];
