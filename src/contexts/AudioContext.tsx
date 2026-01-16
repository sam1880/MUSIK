import React, { createContext, useReducer, useEffect, useCallback, useRef } from 'react';
import * as Tone from 'tone';
import { AudioState, AudioAction, AudioContextValue, Sound } from '@/types';
import { useAudioManager } from '@/hooks/useAudioManager';
import { initializeTransport, startTransport, pauseTransport, stopTransport } from '@/utils/transport';
import { startQuantized, stopQuantized } from '@/utils/audioUtils';
import { setEQ, resetEQ, initializeMasterEQ } from '@/utils/eq';

const initialState: AudioState = {
  isPlaying: false,
  isPaused: false,
  bpm: 180, // 180 BPM for 10-second loops
  characters: Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    sound: null,
    player: null,
    isActive: false,
    volume: 0,
  })),
  currentBeat: 0,
  soundsLoaded: false,
  loadingProgress: 0,
  error: null,
  audioContextStarted: false,
  usingGeneratedSounds: false,
  eq: {
    low: 0,
    mid: 0,
    high: 0,
  },
  masterVolume: 0, // 0 dB (unity gain)
};

function audioReducer(state: AudioState, action: AudioAction): AudioState {
  switch (action.type) {
    case 'PLAY':
      return { ...state, isPlaying: true, isPaused: false };
    
    case 'PAUSE':
      return { ...state, isPlaying: false, isPaused: true };
    
    case 'STOP':
      return { ...state, isPlaying: false, isPaused: false, currentBeat: 0 };
    
    case 'SET_SOUND': {
      const { characterId, sound, player } = action.payload;
      const updatedCharacters = state.characters.map((char) =>
        char.id === characterId
          ? { ...char, sound, player, isActive: true }
          : char
      );
      return { ...state, characters: updatedCharacters };
    }
    
    case 'REMOVE_SOUND': {
      const { characterId } = action.payload;
      const updatedCharacters = state.characters.map((char) => {
        if (char.id === characterId) {
          if (char.player) {
            // stopQuantized is already called in handleRemoveSound
            // Schedule disposal after the quantized stop completes
            // At 120 BPM, max delay is 0.5 seconds, so dispose after 1 second to be safe
            setTimeout(() => {
              if (char.player) {
                char.player.dispose();
              }
            }, 1000);
          }
          return { ...char, sound: null, isActive: false, player: null };
        }
        return char;
      });
      return { ...state, characters: updatedCharacters };
    }
    
    case 'UPDATE_BEAT':
      return { ...state, currentBeat: action.payload };
    
    case 'CLEAR_ALL':
      state.characters.forEach((char) => {
        if (char.player) {
          char.player.stop();
          char.player.dispose();
        }
      });
      return {
        ...state,
        characters: state.characters.map((char) => ({
          ...char,
          sound: null,
          isActive: false,
          player: null,
        })),
        isPlaying: false,
        isPaused: false,
        currentBeat: 0,
      };
    
    case 'SET_BPM':
      return { ...state, bpm: action.payload };
    
    case 'SET_VOLUME': {
      const { characterId, volume } = action.payload;
      const updatedCharacters = state.characters.map((char) => {
        if (char.id === characterId && char.player) {
          char.player.volume.value = volume;
          return { ...char, volume };
        }
        return char;
      });
      return { ...state, characters: updatedCharacters };
    }
    
    case 'SET_LOADING_PROGRESS':
      return { ...state, loadingProgress: action.payload };
    
    case 'SET_SOUNDS_LOADED':
      return { ...state, soundsLoaded: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    case 'SET_AUDIO_CONTEXT_STARTED':
      return { ...state, audioContextStarted: action.payload };
    
    case 'SET_USING_GENERATED_SOUNDS':
      return { ...state, usingGeneratedSounds: action.payload };
    
    case 'SET_EQ': {
      const { low, mid, high } = action.payload;
      setEQ(low, mid, high);
      return { ...state, eq: { low, mid, high } };
    }
    
    case 'RESET_EQ':
      resetEQ();
      return { ...state, eq: { low: 0, mid: 0, high: 0 } };
    
    case 'SET_MASTER_VOLUME':
      return { ...state, masterVolume: action.payload };
    
    default:
      return state;
  }
}

const AudioContext = createContext<AudioContextValue | undefined>(undefined);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(audioReducer, initialState);
  const { playSound } = useAudioManager(dispatch);
  const beatScheduleIdRef = useRef<number | null>(null);

  // Initialize Transport and EQ, start transport immediately
  useEffect(() => {
    initializeTransport(state.bpm);
    initializeMasterEQ(); // Initialize master EQ

    // CRITICAL: Start transport immediately so quantization always works
    // Transport runs continuously, even when "paused"
    startTransport().catch((error) => {
      console.error('Failed to start transport:', error);
    });

    // Schedule beat updates
    beatScheduleIdRef.current = Tone.Transport.scheduleRepeat((time) => {
      Tone.Draw.schedule(() => {
        const position = Tone.Transport.position.toString();
        const parts = position.split(':');
        const beat = Math.floor(parseFloat(parts[2] || '0'));
        dispatch({ type: 'UPDATE_BEAT', payload: beat % 4 });
      }, time);
    }, '4n');

    return () => {
      if (beatScheduleIdRef.current !== null) {
        Tone.Transport.clear(beatScheduleIdRef.current);
      }
      // Don't stop transport on cleanup - let it run
    };
  }, []);

  // Update BPM when state changes
  useEffect(() => {
    Tone.Transport.bpm.rampTo(state.bpm, 0.5);
  }, [state.bpm]);

  const startAudioContext = useCallback(async () => {
    try {
      await Tone.start();
      dispatch({ type: 'SET_AUDIO_CONTEXT_STARTED', payload: true });
    } catch (error) {
      dispatch({ 
        type: 'SET_ERROR', 
        payload: 'Please click anywhere on the page to enable audio' 
      });
    }
  }, []);

  const handlePlaySound = useCallback(async (characterId: number, sound: Sound) => {
    try {
      if (!state.audioContextStarted) {
        await startAudioContext();
      }

      // Ensure transport is running
      if (Tone.Transport.state !== 'started') {
        await startTransport();
      }

      const player = await playSound(characterId, sound);
      
      // CRITICAL: Use quantized start - sound will wait for next beat
      startQuantized(player);
      
      // Update visual state IMMEDIATELY (instant feedback)
      dispatch({ 
        type: 'SET_SOUND', 
        payload: { characterId, sound, player } 
      });
      
      // Don't auto-start transport - it should already be running
    } catch (error) {
      dispatch({ 
        type: 'SET_ERROR', 
        payload: error instanceof Error ? error.message : 'Failed to play sound' 
      });
    }
  }, [playSound, state.audioContextStarted, startAudioContext]);

  const handleRemoveSound = useCallback(async (characterId: number) => {
    const character = state.characters.find((c) => c.id === characterId);
    if (character?.player) {
      stopQuantized(character.player);
    }
    dispatch({ type: 'REMOVE_SOUND', payload: { characterId } });
  }, [state.characters]);

  const handleTogglePlayPause = useCallback(async () => {
    try {
      if (!state.audioContextStarted) {
        await startAudioContext();
      }

      // Ensure transport is running (for quantization)
      if (Tone.Transport.state !== 'started') {
        await startTransport();
      }

      if (state.isPlaying) {
        // Pause playback but keep transport running
        pauseTransport();
        dispatch({ type: 'PAUSE' });
      } else {
        // Resume playback
        await startTransport();
        dispatch({ type: 'PLAY' });
      }
    } catch (error) {
      dispatch({ 
        type: 'SET_ERROR', 
        payload: error instanceof Error ? error.message : 'Failed to toggle playback' 
      });
    }
  }, [state.isPlaying, state.audioContextStarted, startAudioContext]);

  const handleStop = useCallback(() => {
    stopTransport();
    state.characters.forEach((char) => {
      if (char.player) {
        char.player.stop();
      }
    });
    dispatch({ type: 'STOP' });
  }, [state.characters]);

  const handleClearAll = useCallback(() => {
    stopTransport();
    state.characters.forEach((char) => {
      if (char.player) {
        char.player.stop();
        char.player.dispose();
      }
    });
    dispatch({ type: 'CLEAR_ALL' });
  }, [state.characters]);

  const handleSetBPM = useCallback((bpm: number) => {
    const clampedBPM = Math.max(60, Math.min(180, bpm));
    dispatch({ type: 'SET_BPM', payload: clampedBPM });
  }, []);

  const value: AudioContextValue = {
    state,
    dispatch,
    playSound: handlePlaySound,
    removeSound: handleRemoveSound,
    togglePlayPause: handleTogglePlayPause,
    stop: handleStop,
    clearAll: handleClearAll,
    setBPM: handleSetBPM,
    startAudioContext,
  };

  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
}

export function useAudioContext(): AudioContextValue {
  const context = React.useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudioContext must be used within an AudioProvider');
  }
  return context;
}
