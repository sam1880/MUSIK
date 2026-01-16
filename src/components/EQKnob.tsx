import { useState, useRef, useEffect } from 'react';
import { useAudioContext } from '@/contexts/AudioContext';

interface EQKnobProps {
  label: string;
  rotation: number;
}

export default function EQKnob({ label, rotation: initialRotation }: EQKnobProps) {
  const { state, dispatch } = useAudioContext();
  const [isDragging, setIsDragging] = useState(false);
  const [rotation, setRotation] = useState(initialRotation);
  const knobRef = useRef<HTMLDivElement>(null);
  const startYRef = useRef(0);
  const startRotationRef = useRef(0);

  // Update rotation when state changes externally
  useEffect(() => {
    if (!isDragging) {
      // Map EQ mid value to rotation: -20 dB = -180°, 0 dB = 0°, +20 dB = +180°
      const eqMid = state.eq.mid;
      setRotation((eqMid / 20) * 180);
    }
  }, [state.eq.mid, isDragging]);

  // Simple EQ control: rotate knob to adjust mid frequencies
  // Rotation range: -180 to +180 degrees
  // Maps to EQ mid: -20 to +20 dB
  
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startYRef.current = e.clientY;
    startRotationRef.current = rotation;
    e.preventDefault();
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;

      const deltaY = startYRef.current - e.clientY; // Invert so up = increase
      const sensitivity = 2; // Degrees per pixel
      const newRotation = startRotationRef.current + deltaY * sensitivity;
      
      // Clamp rotation to -180 to +180 degrees
      const clampedRotation = Math.max(-180, Math.min(180, newRotation));
      setRotation(clampedRotation);
      
      // Map rotation to EQ mid value (-20 to +20 dB)
      // -180° = -20 dB, 0° = 0 dB, +180° = +20 dB
      const eqMid = (clampedRotation / 180) * 20;
      
      dispatch({
        type: 'SET_EQ',
        payload: {
          low: state.eq.low,
          mid: eqMid,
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
        ref={knobRef}
        onMouseDown={handleMouseDown}
        style={{
          width: '42px',
          height: '42px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #3A3A3A 0%, #1A1A1A 100%)',
          border: '2px solid #555',
          boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.6), 0 2px 4px rgba(0, 0, 0, 0.3)',
          position: 'relative',
          cursor: isDragging ? 'grabbing' : 'grab',
          userSelect: 'none',
        }}
      >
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
          transformOrigin: '50% 100%',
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
