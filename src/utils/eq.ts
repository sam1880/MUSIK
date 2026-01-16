import * as Tone from 'tone';

// Master EQ and Volume instances - shared across all audio
let masterEQ: Tone.EQ3 | null = null;
let masterVolume: Tone.Volume | null = null;

/**
 * Initialize the master EQ effect
 * This will be inserted between all players and the destination
 */
export function initializeMasterEQ(): Tone.EQ3 {
  if (masterEQ) {
    return masterEQ;
  }

  // Create master volume first (0 dB = unity gain)
  masterVolume = new Tone.Volume(0);
  
  // Create a 3-band EQ (Low, Mid, High) and route through volume to destination
  masterEQ = new Tone.EQ3({
    low: 0,    // Bass: -20 to +20 dB
    mid: 0,    // Mid: -20 to +20 dB
    high: 0,   // Treble: -20 to +20 dB
  }).connect(masterVolume).toDestination();

  return masterEQ;
}

/**
 * Set EQ values
 * @param low - Bass frequency gain (-20 to +20 dB)
 * @param mid - Mid frequency gain (-20 to +20 dB)
 * @param high - Treble frequency gain (-20 to +20 dB)
 */
export function setEQ(low: number, mid: number, high: number): void {
  if (!masterEQ) {
    initializeMasterEQ();
  }
  
  if (masterEQ) {
    masterEQ.low.value = Math.max(-20, Math.min(20, low));
    masterEQ.mid.value = Math.max(-20, Math.min(20, mid));
    masterEQ.high.value = Math.max(-20, Math.min(20, high));
  }
}

/**
 * Get the master EQ instance for routing audio through it
 */
export function getMasterEQ(): Tone.EQ3 | null {
  return masterEQ;
}

/**
 * Reset EQ to flat (0 dB on all bands)
 */
export function resetEQ(): void {
  setEQ(0, 0, 0);
}

/**
 * Set master volume
 * @param volume - Volume in dB (-60 to +12)
 */
export function setMasterVolume(volume: number): void {
  if (!masterVolume) {
    initializeMasterEQ();
  }
  
  if (masterVolume) {
    masterVolume.volume.value = Math.max(-60, Math.min(12, volume));
  }
}

/**
 * Get the master volume instance
 */
export function getMasterVolume(): Tone.Volume | null {
  return masterVolume;
}
