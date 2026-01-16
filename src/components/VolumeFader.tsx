import { useState, useRef, useEffect } from 'react';
import { useAudioContext } from '@/contexts/AudioContext';
import { setMasterVolume } from '@/utils/eq';

interface VolumeFaderProps {
  label: string;
}

export default function VolumeFader({ label }: VolumeFaderProps) {
  const { state, dispatch } = useAudioContext();
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  const startYRef = useRef(0);
  const startValueRef = useRef(0);

  // Volume range: -60 dB to +12 dB (typical mixing console range)
  // Slider position: 0% (bottom) = -60 dB, 100% (top) = +12 dB
  const valueToPosition = (value: number) => {
    // Map -60 to +12 dB to 0 to 100%
    return ((value + 60) / 72) * 100;
  };

  const currentPosition = valueToPosition(state.masterVolume || 0);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startYRef.current = e.clientY;
    startValueRef.current = state.masterVolume || 0;
    e.preventDefault();
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !sliderRef.current) return;

      const deltaY = startYRef.current - e.clientY; // Invert so up = increase
      const sensitivity = 0.3; // dB per pixel
      const newValue = startValueRef.current + deltaY * sensitivity;
      
      // Clamp to -60 to +12 dB
      const clampedValue = Math.max(-60, Math.min(12, newValue));
      
      // Update master volume
      setMasterVolume(clampedValue);
      
      dispatch({
        type: 'SET_MASTER_VOLUME',
        payload: clampedValue,
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, state.masterVolume, dispatch]);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '4px',
    }}>
      <div
        ref={sliderRef}
        onMouseDown={handleMouseDown}
        style={{
          width: '24px',
          height: '80px',
          background: 'linear-gradient(180deg, #1A1A1A 0%, #2A2A2A 50%, #1A1A1A 100%)',
          border: '2px solid #555',
          borderRadius: '4px',
          position: 'relative',
          cursor: isDragging ? 'grabbing' : 'grab',
          userSelect: 'none',
          boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.6)',
        }}
      >
        {/* Track indicator */}
        <div style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: '2px',
          height: '100%',
          background: '#444',
        }} />
        
        {/* Fader handle */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: `${currentPosition}%`,
            transform: 'translate(-50%, 50%)',
            width: '20px',
            height: '8px',
            background: 'linear-gradient(135deg, #FF6B9D 0%, #E85A8A 100%)',
            border: '1px solid #D14A7A',
            borderRadius: '2px',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.4), inset 0 1px 2px rgba(255, 255, 255, 0.2)',
            cursor: isDragging ? 'grabbing' : 'grab',
          }}
        />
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
