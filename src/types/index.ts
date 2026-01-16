import * as Tone from 'tone';

export type SoundCategory = 'drums' | 'bass' | 'melody' | 'vocal' | 'effects';

export interface Sound {
  id: string;
  name: string;
  category: SoundCategory;
  icon: string;
  file: string;
  color: string;
}

export interface Character {
  id: number;
  sound: Sound | null;
  player: Tone.Player | null;
  isActive: boolean;
  volume: number;
}

export interface AudioState {
  isPlaying: boolean;
  isPaused: boolean;
  bpm: number;
  characters: Character[];
  currentBeat: number;
  soundsLoaded: boolean;
  loadingProgress: number;
  error: string | null;
  audioContextStarted: boolean;
  usingGeneratedSounds: boolean;
}

export type AudioAction =
  | { type: 'PLAY' }
  | { type: 'PAUSE' }
  | { type: 'STOP' }
  | { type: 'SET_SOUND'; payload: { characterId: number; sound: Sound; player: Tone.Player } }
  | { type: 'REMOVE_SOUND'; payload: { characterId: number } }
  | { type: 'UPDATE_BEAT'; payload: number }
  | { type: 'CLEAR_ALL' }
  | { type: 'SET_BPM'; payload: number }
  | { type: 'SET_VOLUME'; payload: { characterId: number; volume: number } }
  | { type: 'SET_LOADING_PROGRESS'; payload: number }
  | { type: 'SET_SOUNDS_LOADED'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_AUDIO_CONTEXT_STARTED'; payload: boolean }
  | { type: 'SET_USING_GENERATED_SOUNDS'; payload: boolean };

export interface AudioContextValue {
  state: AudioState;
  dispatch: React.Dispatch<AudioAction>;
  playSound: (characterId: number, sound: Sound) => Promise<void>;
  removeSound: (characterId: number) => Promise<void>;
  togglePlayPause: () => Promise<void>;
  stop: () => void;
  clearAll: () => void;
  setBPM: (bpm: number) => void;
  startAudioContext: () => Promise<void>;
}
