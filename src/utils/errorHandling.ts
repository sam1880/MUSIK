export class AudioError extends Error {
  constructor(
    message: string,
    public code: string
  ) {
    super(message);
    this.name = 'AudioError';
  }
}

export function handleAudioError(error: unknown): string {
  console.error('Audio Error:', error);

  if (error instanceof AudioError) {
    const errorMessages: Record<string, string> = {
      'audio-context-suspended': 'Click anywhere on the page to enable audio',
      'file-load-failed': 'Failed to load audio files. Please refresh the page.',
      'playback-failed': 'Playback error. Please try again.',
      'browser-not-supported': 'Your browser does not support audio. Please use Chrome, Firefox, Safari, or Edge.',
    };

    return errorMessages[error.code] || 'An unexpected error occurred';
  }

  return 'An unexpected error occurred. Please refresh the page.';
}
