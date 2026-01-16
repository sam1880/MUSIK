import { useState, useRef, useEffect } from 'react';
import { useAudioContext } from '@/contexts/AudioContext';

interface EQSliderProps {
  label: string;
}

export default function EQSlider({ label }: EQSliderProps) {
  const { state, dispatch } = useAudioContext();
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  const startYRef = useRef(0);
  const startValueRef = useRef(0);

  // EQ range: -20 dB to +20 dB
  // Slider position: 0% (bottom) = -20 dB, 50% (middle) = 0 dB, 100% (top) = +20 dB
  const valueToPosition = (value: number) => {
    // Map -20 to +20 dB to 0 to 100%
    return ((value + 20) / 40) * 100;
  };

  const currentPosition = valueToPosition(state.eq.mid);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startYRef.current = e.clientY;
    startValueRef.current = state.eq.mid;
    e.preventDefault();
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !sliderRef.current) return;

      const deltaY = startYRef.current - e.clientY; // Invert so up = increase
      const sensitivity = 0.5; // dB per pixel
      const newValue = startValueRef.current + deltaY * sensitivity;
      
      // Clamp to -20 to +20 dB
      const clampedValue = Math.max(-20, Math.min(20, newValue));
      
      dispatch({
        type: 'SET_EQ',
        payload: {
          low: state.eq.low,
          mid: clampedValue,
          high: state.eq.high,
        },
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
  }, [isDragging, state.eq, dispatch]);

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
            background: 'linear-gradient(135deg, #4ECDC4 0%, #3A9A94 100%)',
            border: '1px solid #2A7A75',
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
