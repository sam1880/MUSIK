import * as Tone from 'tone';

let transportInitialized = false;

export function initializeTransport(bpm: number = 180): void {
  if (transportInitialized) {
    // Just update BPM if already initialized
    Tone.Transport.bpm.value = bpm;
    return;
  }

  Tone.Transport.bpm.value = bpm;
  Tone.Transport.loop = true;
  Tone.Transport.loopStart = 0;
  Tone.Transport.loopEnd = '10s'; // 10 seconds (30 beats at 180 BPM)
  Tone.Transport.timeSignature = [4, 4];
  
  transportInitialized = true;
}

export async function startTransport(): Promise<void> {
  await Tone.start();
  
  // CRITICAL: Transport should run continuously
  // This allows quantization to work even when "paused"
  if (Tone.Transport.state !== 'started') {
    Tone.Transport.start();
  }
}

export function pauseTransport(): void {
  // Don't stop transport, just pause it
  // This keeps the clock running for quantization
  Tone.Transport.pause();
}

export function stopTransport(): void {
  // Only stop if we really need to (cleanup)
  Tone.Transport.stop();
  Tone.Transport.cancel(0);
}

export function setBPM(bpm: number): void {
  Tone.Transport.bpm.rampTo(bpm, 0.5);
}
