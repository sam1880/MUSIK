import * as Tone from 'tone';

/**
 * CRITICAL: Starts a sound quantized to the next beat boundary
 * Uses '@4n' which means "start at the next quarter note (beat) boundary"
 * This ensures PERFECT synchronization - all sounds align to the beat grid
 * 
 * At 180 BPM:
 * - 1 beat = 0.333 seconds (333ms)
 * - Maximum delay = 333ms (if clicked right after a beat)
 * - Minimum delay = ~0ms (if clicked just before next beat)
 * 
 * What '@4n' means:
 * - 4n = quarter note (one beat in 4/4 time)
 * - @4n = "start at the next quarter note boundary"
 * - Tone.js automatically calculates when that is and schedules the sound
 */
export function startQuantized(player: Tone.Player): void {
  if (!player) {
    console.error('Player is null or undefined');
    return;
  }

  // If already playing, don't restart
  if (player.state === 'started') {
    console.log('Player already playing');
    return;
  }

  // CRITICAL: Start on next quarter note (beat) using '@4n'
  // '@4n' means "start at the next quarter note boundary"
  player.start('@4n');
  
  console.log('Sound scheduled to start at next beat');
}

/**
 * Stops a sound quantized to the next beat boundary
 * This prevents abrupt cutoffs and ensures smooth transitions
 */
export function stopQuantized(player: Tone.Player): void {
  if (!player) {
    console.error('Player is null or undefined');
    return;
  }

  // If not playing, nothing to stop
  if (player.state !== 'started') {
    console.log('Player not playing');
    return;
  }

  // Stop on next quarter note for smooth transition
  player.stop('@4n');
  
  console.log('Sound scheduled to stop at next beat');
}
