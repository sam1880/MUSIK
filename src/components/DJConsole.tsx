import { useAudioContext } from '@/contexts/AudioContext';
import WaveformVisualizer from './WaveformVisualizer';
import IndicatorLights from './IndicatorLights';
import DrumPads from './DrumPads';
import TransportControls from './TransportControls';

export default function DJConsole() {
  const { state } = useAudioContext();
  const activePads = state.characters.filter((c) => c.isActive).length;

  return (
    <div className="console-wrapper">
      {/* Layered shadows for depth */}
      <div className="console-shadow-3" />
      <div className="console-shadow-2" />
      <div className="console-shadow-1" />

      {/* Main console body */}
      <div className="console">
        {/* Screen display */}
        <div className="console-screen">
          <div className="screen-glow" />
          <WaveformVisualizer isPlaying={state.isPlaying} />
          <div className="bpm-display">{state.bpm} BPM</div>
        </div>

        {/* Indicator lights */}
        <IndicatorLights activeCount={activePads} />

        {/* Drum pads grid */}
        <DrumPads />

        {/* Transport controls */}
        <TransportControls />
      </div>
    </div>
  );
}
