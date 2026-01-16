import { Play, Pause, Square, Trash2 } from 'lucide-react';
import { useAudioContext } from '@/contexts/AudioContext';
import { useEffect } from 'react';

export default function Controls() {
  const { state, togglePlayPause, stop, clearAll } = useAudioContext();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (e.key === ' ') {
        e.preventDefault();
        togglePlayPause();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [togglePlayPause]);

  return (
    <div className="flex flex-wrap justify-center gap-4 mt-8">
      <button
        onClick={togglePlayPause}
        className="flex items-center gap-2 bg-[#51CF66] hover:bg-[#40c057] text-white px-6 py-3 rounded-lg font-medium transition-all hover:scale-105 shadow-lg"
        aria-label={state.isPlaying ? 'Pause' : 'Play'}
      >
        {state.isPlaying ? <Pause size={20} /> : <Play size={20} />}
        <span>{state.isPlaying ? 'Pause' : 'Play'}</span>
        <span className="text-xs opacity-75">(Space)</span>
      </button>

      <button
        onClick={stop}
        className="flex items-center gap-2 bg-[#2D2D4A] hover:bg-[#3A3A5C] text-white px-6 py-3 rounded-lg font-medium transition-all hover:scale-105"
        aria-label="Stop"
      >
        <Square size={20} />
        <span>Stop</span>
      </button>

      <button
        onClick={clearAll}
        className="flex items-center gap-2 bg-[#FF6B6B20] hover:bg-[#FF6B6B30] text-[#FF6B6B] border border-[#FF6B6B] px-6 py-3 rounded-lg font-medium transition-all hover:scale-105"
        aria-label="Clear all"
      >
        <Trash2 size={20} />
        <span>Clear All</span>
      </button>
    </div>
  );
}
