import { useState, useEffect, useRef, useCallback } from 'react';
import * as Tone from 'tone';
import { SOUNDS } from '@/data/sounds';
import { Sound, AudioAction } from '@/types';
import { AudioError } from '@/utils/errorHandling';
import { generateTestSound } from '@/utils/soundGenerator';
import { initializeMasterEQ } from '@/utils/eq';

export function useAudioManager(dispatch: React.Dispatch<AudioAction>) {
  const [isLoaded, setIsLoaded] = useState(false);
  const playersRef = useRef<Record<string, Tone.Player>>({});
  const useGeneratedSounds = useRef(false);

  // Load all sounds
  useEffect(() => {
    const loadSounds = async () => {
      try {
        const totalSounds = SOUNDS.length;
        let loadedCount = 0;
        let hasErrors = false;

        // Initialize master EQ
        const masterEQ = initializeMasterEQ();

        const loadPromises = SOUNDS.map(async (sound) => {
          try {
            const player = new Tone.Player({
              url: sound.file,
              loop: true,
              loopStart: 0,
              loopEnd: 10, // 10 seconds (30 beats at 180 BPM)
              fadeIn: 0.02, // 20ms fade to avoid clicks
              fadeOut: 0.02, // 20ms fade to avoid clicks
            }).connect(masterEQ); // Route through EQ instead of directly to destination

            await player.load(sound.file);
            player.volume.value = -8; // Reduce volume to prevent clipping when multiple sounds play
            playersRef.current[sound.id] = player;
            loadedCount++;
            const progress = (loadedCount / totalSounds) * 100;
            dispatch({ type: 'SET_LOADING_PROGRESS', payload: progress });
          } catch (error) {
            console.warn(`Failed to load ${sound.name}, will use generated sound:`, error);
            hasErrors = true;
            // Don't throw, we'll use generated sounds as fallback
            loadedCount++;
            const progress = (loadedCount / totalSounds) * 100;
            dispatch({ type: 'SET_LOADING_PROGRESS', payload: progress });
          }
        });

        await Promise.all(loadPromises);

        // If any files failed to load, use generated sounds
        if (hasErrors) {
          useGeneratedSounds.current = true;
          dispatch({ type: 'SET_USING_GENERATED_SOUNDS', payload: true });
          console.log('Using generated test sounds (audio files not found)');
        }

        setIsLoaded(true);
        dispatch({ type: 'SET_SOUNDS_LOADED', payload: true });
      } catch (error) {
        // Even if everything fails, use generated sounds
        useGeneratedSounds.current = true;
        dispatch({ type: 'SET_USING_GENERATED_SOUNDS', payload: true });
        setIsLoaded(true);
        dispatch({ type: 'SET_SOUNDS_LOADED', payload: true });
        console.log('Using generated test sounds');
      }
    };

    loadSounds();

    return () => {
      Object.values(playersRef.current).forEach((player) => {
        player.dispose();
      });
      playersRef.current = {};
    };
  }, [dispatch]);

  const createPlayer = useCallback(async (sound: Sound): Promise<Tone.Player> => {
    // Initialize master EQ
    const masterEQ = initializeMasterEQ();

    // If using generated sounds or file doesn't exist, generate one
    if (useGeneratedSounds.current || !playersRef.current[sound.id]) {
      const generatedPlayer = await generateTestSound(sound);
      // Disconnect from destination and route through EQ
      generatedPlayer.disconnect();
      generatedPlayer.connect(masterEQ);
      // Generated players already have proper loop settings (2 seconds = 1 measure at 120 BPM)
      // loopEnd is set to duration (2 seconds) in soundGenerator.ts
      return generatedPlayer;
    }

    // Otherwise, create a new instance from the loaded file
    const player = new Tone.Player({
      url: sound.file,
      loop: true,
      loopStart: 0,
      loopEnd: 10, // 10 seconds (30 beats at 180 BPM)
      fadeIn: 0.02, // 20ms fade to avoid clicks
      fadeOut: 0.02, // 20ms fade to avoid clicks
    }).connect(masterEQ); // Route through EQ instead of directly to destination

    try {
      await player.load(sound.file);
      player.volume.value = -8; // Reduce volume to prevent clipping when multiple sounds play
      return player;
    } catch (error) {
      // Fallback to generated sound if file load fails
      console.warn(`Failed to load ${sound.name}, using generated sound`);
      const generatedPlayer = await generateTestSound(sound);
      // Generated players already have proper loop settings (2 seconds = 1 measure at 120 BPM)
      return generatedPlayer;
    }
  }, []);

  const playSound = useCallback(async (_characterId: number, sound: Sound): Promise<Tone.Player> => {
    try {
      const player = await createPlayer(sound);
      return player;
    } catch (error) {
      throw new AudioError(
        error instanceof Error ? error.message : 'Failed to play sound',
        'playback-failed'
      );
    }
  }, [createPlayer]);

  const stopSound = useCallback((player: Tone.Player | null): void => {
    if (player) {
      player.stop();
      player.dispose();
    }
  }, []);

  const stopAllSounds = useCallback((): void => {
    Object.values(playersRef.current).forEach((player) => {
      if (player.state === 'started') {
        player.stop();
      }
    });
  }, []);

  return {
    isLoaded,
    playSound,
    stopSound,
    stopAllSounds,
  };
}
