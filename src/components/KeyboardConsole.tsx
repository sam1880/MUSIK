import { useAudioContext } from '@/contexts/AudioContext';
import { Play, Pause, Square } from 'lucide-react';
import { SOUNDS } from '@/data/sounds';
import { useState, useEffect } from 'react';

// Knob component
function Knob({ label, rotation }: { label: string; rotation: number }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '4px',
    }}>
      <div style={{
        width: '42px',
        height: '42px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #3A3A3A 0%, #1A1A1A 100%)',
        border: '2px solid #555',
        boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.6), 0 2px 4px rgba(0, 0, 0, 0.3)',
        position: 'relative',
        cursor: 'pointer',
      }}>
        <div style={{
          position: 'absolute',
          top: '5px',
          left: '50%',
          transform: `translateX(-50%) rotate(${rotation}deg)`,
          width: '2px',
          height: '10px',
          background: 'white',
          borderRadius: '1px',
          boxShadow: '0 0 4px rgba(255, 255, 255, 0.8)',
        }} />
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '16px',
          height: '16px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #2A2A2A 0%, #1A1A1A 100%)',
          border: '1px solid #444',
        }} />
      </div>
      <span style={{
        fontSize: '8px',
        color: '#333',
        fontWeight: '700',
        textTransform: 'uppercase',
      }}>{label}</span>
    </div>
  );
}

// Waveform bar component
function WaveformBar({ isPlaying }: { isPlaying: boolean }) {
  const [height, setHeight] = useState(20);

  useEffect(() => {
    if (!isPlaying) {
      setHeight(20);
      return;
    }

    const interval = setInterval(() => {
      setHeight(Math.random() * 40 + 10);
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div
      style={{
        width: '3px',
        height: `${height}px`,
        background: '#4ECDC4',
        borderRadius: '2px',
        boxShadow: '0 0 8px rgba(78, 205, 196, 0.6)',
        transition: 'height 0.1s ease',
      }}
    />
  );
}

// Piano keys component
function PianoKeys() {
  const whiteKeys = 21;
  const blackKeyPositions = [0, 1, 3, 4, 5, 7, 8, 10, 11, 12, 14, 15, 17, 18, 19];

  return (
    <div style={{
      position: 'relative',
      background: '#1A1A1A',
      padding: '10px 8px 8px 8px',
      borderRadius: '8px',
      boxShadow: 'inset 0 2px 6px rgba(0, 0, 0, 0.6)',
    }}>
      <div style={{
        display: 'flex',
        gap: '1px',
        position: 'relative',
      }}>
        {/* White keys */}
        {Array.from({ length: whiteKeys }).map((_, i) => (
          <div
            key={`white-${i}`}
            style={{
              flex: 1,
              height: '70px',
              background: 'linear-gradient(180deg, #FAFAFA 0%, #E5E5E5 100%)',
              border: '1px solid #CCC',
              borderRadius: '0 0 3px 3px',
              boxShadow: '0 2px 3px rgba(0, 0, 0, 0.3), inset 0 -2px 2px rgba(0, 0, 0, 0.1)',
              cursor: 'pointer',
              transition: 'all 0.05s ease',
              position: 'relative',
            }}
            onMouseDown={(e) => {
              e.currentTarget.style.background = 'linear-gradient(180deg, #E0E0E0 0%, #D0D0D0 100%)';
              e.currentTarget.style.transform = 'translateY(1px)';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.background = 'linear-gradient(180deg, #FAFAFA 0%, #E5E5E5 100%)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'linear-gradient(180deg, #FAFAFA 0%, #E5E5E5 100%)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          />
        ))}

        {/* Black keys */}
        {blackKeyPositions.map((pos) => (
          <div
            key={`black-${pos}`}
            style={{
              position: 'absolute',
              left: `calc(${(pos + 0.7) * (100 / whiteKeys)}%)`,
              top: 0,
              width: `calc(100% / ${whiteKeys * 1.67})`,
              height: '35px',
              background: 'linear-gradient(180deg, #2A2A2A 0%, #1A1A1A 100%)',
              border: '1px solid #000',
              borderRadius: '0 0 2px 2px',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.6), inset 0 1px 1px rgba(255, 255, 255, 0.1)',
              cursor: 'pointer',
              zIndex: 2,
              transition: 'all 0.05s ease',
            }}
            onMouseDown={(e) => {
              e.currentTarget.style.background = 'linear-gradient(180deg, #1A1A1A 0%, #0A0A0A 100%)';
              e.currentTarget.style.transform = 'translateY(1px)';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.background = 'linear-gradient(180deg, #2A2A2A 0%, #1A1A1A 100%)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'linear-gradient(180deg, #2A2A2A 0%, #1A1A1A 100%)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function KeyboardConsole() {
  const { state, playSound, removeSound, togglePlayPause, stop, clearAll } = useAudioContext();
  const [activePads, setActivePads] = useState<Set<number>>(new Set());

  // Sync activePads with state
  useEffect(() => {
    const activeSet = new Set<number>();
    state.characters.forEach((char, index) => {
      if (char.isActive) {
        activeSet.add(index + 1);
      }
    });
    setActivePads(activeSet);
  }, [state.characters]);

  const pads = SOUNDS.map((sound, index) => ({
    id: index + 1,
    label: sound.name.toUpperCase(),
    icon: sound.icon,
    color: sound.color,
    category: sound.category,
    sound,
    characterId: index + 1,
  }));

  const togglePad = async (pad: typeof pads[0]) => {
    if (activePads.has(pad.id)) {
      await removeSound(pad.characterId);
    } else {
      await playSound(pad.characterId, pad.sound);
    }
  };

  return (
    <div style={{
      position: 'relative',
      width: '550px',
      maxWidth: '90%',
      marginBottom: '40px',
      marginTop: 'auto',
      zIndex: 10,
    }}>
      {/* Shadow layer */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        top: '8px',
        borderRadius: '16px',
        background: 'rgba(0, 0, 0, 0.5)',
        filter: 'blur(12px)',
      }} />

      {/* Main keyboard body */}
      <div style={{
        position: 'relative',
        background: 'linear-gradient(135deg, #E8E8E8 0%, #D5D5D5 50%, #C0C0C0 100%)',
        borderRadius: '14px',
        border: '3px solid #999',
        padding: '12px',
        boxShadow: 'inset 0 2px 6px rgba(255, 255, 255, 0.4), inset 0 -2px 6px rgba(0, 0, 0, 0.2)',
      }}>
        {/* Top section with knobs, controls and screen */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '10px',
        }}>
          {/* Left side - Knobs and controls */}
          <div style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'flex-start',
          }}>
            {/* Beat indicator lights */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              marginTop: '4px',
            }}>
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: state.currentBeat === i && state.isPlaying ? '#51CF66' : 'rgba(81, 207, 102, 0.2)',
                    boxShadow: state.currentBeat === i && state.isPlaying
                      ? '0 0 8px #51CF66, 0 0 16px rgba(81, 207, 102, 0.6)'
                      : 'inset 0 1px 2px rgba(0, 0, 0, 0.3)',
                    transition: 'all 0.2s ease',
                    border: '1px solid #666',
                  }}
                />
              ))}
            </div>

            {/* Volume Knob */}
            <Knob label="VOL" rotation={0} />

            {/* EQ Knob */}
            <Knob label="EQ" rotation={45} />

            {/* Transport controls */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              marginLeft: '4px',
            }}>
              <button
                onClick={togglePlayPause}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  border: '2px solid #555',
                  background: state.isPlaying
                    ? 'linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%)'
                    : 'linear-gradient(135deg, #51CF66 0%, #69D97B 100%)',
                  color: 'white',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'inset 0 1px 2px rgba(255, 255, 255, 0.2), 0 2px 4px rgba(0, 0, 0, 0.3)',
                  transition: 'all 0.15s ease',
                }}
              >
                {state.isPlaying ? <Pause size={14} /> : <Play size={14} />}
              </button>

              <button
                onClick={stop}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  border: '2px solid #555',
                  background: 'linear-gradient(135deg, #3A3A3A 0%, #2A2A2A 100%)',
                  color: 'white',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'inset 0 1px 2px rgba(255, 255, 255, 0.1), 0 2px 4px rgba(0, 0, 0, 0.3)',
                  transition: 'all 0.15s ease',
                }}
              >
                <Square size={14} />
              </button>

              <button
                onClick={clearAll}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '6px',
                  border: '2px solid #555',
                  background: 'linear-gradient(135deg, #3A3A3A 0%, #2A2A2A 100%)',
                  color: 'white',
                  fontSize: '8px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  boxShadow: 'inset 0 1px 2px rgba(255, 255, 255, 0.1), 0 2px 4px rgba(0, 0, 0, 0.3)',
                  transition: 'all 0.15s ease',
                }}
              >
                CLR
              </button>
            </div>
          </div>

          {/* Right side - Screen display */}
          <div style={{
            width: '200px',
            background: '#1A1A1A',
            borderRadius: '8px',
            padding: '10px',
            border: '2px solid #333',
            boxShadow: 'inset 0 2px 8px rgba(0, 0, 0, 0.7)',
          }}>
            {/* Mini waveform */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '2px',
              height: '28px',
              marginBottom: '6px',
            }}>
              {Array.from({ length: 16 }).map((_, i) => (
                <WaveformBar key={i} isPlaying={state.isPlaying} />
              ))}
            </div>

            {/* BPM Display */}
            <div style={{
              color: '#4ECDC4',
              fontSize: '16px',
              fontWeight: '700',
              textAlign: 'center',
              textShadow: '0 0 8px rgba(78, 205, 196, 0.8)',
            }}>
              {state.bpm} BPM
            </div>
          </div>
        </div>

        {/* Drum pads section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '6px',
          marginBottom: '14px',
        }}>
          {pads.map((pad) => {
            const isActive = activePads.has(pad.id);
            return (
              <button
                key={pad.id}
                onClick={() => togglePad(pad)}
                style={{
                  height: '44px',
                  borderRadius: '6px',
                  border: isActive ? `2px solid ${pad.color}` : '2px solid #555',
                  background: isActive
                    ? `linear-gradient(135deg, ${pad.color} 0%, ${pad.color}dd 100%)`
                    : 'linear-gradient(135deg, #3A3A3A 0%, #222 100%)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '2px',
                  fontSize: '8px',
                  fontWeight: '700',
                  color: isActive ? 'white' : '#888',
                  textShadow: isActive ? '0 1px 3px rgba(0, 0, 0, 0.6)' : 'none',
                  transition: 'all 0.1s ease',
                  boxShadow: isActive
                    ? `0 0 12px ${pad.color}80, 0 2px 6px rgba(0, 0, 0, 0.5), inset 0 -1px 4px rgba(0, 0, 0, 0.3)`
                    : 'inset 0 1px 2px rgba(255, 255, 255, 0.1), inset 0 -1px 2px rgba(0, 0, 0, 0.4), 0 2px 4px rgba(0, 0, 0, 0.3)',
                  transform: isActive ? 'translateY(-2px)' : 'translateY(0)',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.transform = 'translateY(-1px)';
                    e.currentTarget.style.borderColor = '#777';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = '#555';
                  }
                }}
              >
                <span style={{ fontSize: '14px' }}>{pad.icon}</span>
                <span>{pad.label}</span>
              </button>
            );
          })}
        </div>

        {/* Piano keys section */}
        <PianoKeys />
      </div>
    </div>
  );
}
