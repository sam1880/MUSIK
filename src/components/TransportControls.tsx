import { Play, Pause, Square, RotateCcw } from 'lucide-react';
import { useAudioContext } from '@/contexts/AudioContext';

export default function TransportControls() {
  const { state, togglePlayPause, stop, clearAll } = useAudioContext();

  return (
    <div className="transport-controls">
      <button
        onClick={clearAll}
        className="btn-reset"
        aria-label="Reset"
        title="Clear All"
      >
        <RotateCcw size={20} />
      </button>
      <button
        onClick={togglePlayPause}
        className={`btn-play ${state.isPlaying ? 'playing' : ''}`}
        aria-label={state.isPlaying ? 'Pause' : 'Play'}
      >
        {state.isPlaying ? <Pause size={24} /> : <Play size={24} />}
      </button>
      <button
        onClick={stop}
        className="btn-stop"
        aria-label="Stop"
      >
        <Square size={20} />
      </button>
    </div>
  );
}
