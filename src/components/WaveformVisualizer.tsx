import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface WaveformVisualizerProps {
  isPlaying: boolean;
}

export default function WaveformVisualizer({ isPlaying }: WaveformVisualizerProps) {
  const [bars, setBars] = useState(Array(20).fill(20));

  useEffect(() => {
    if (!isPlaying) {
      setBars(Array(20).fill(10));
      return;
    }

    const interval = setInterval(() => {
      setBars((prev) => prev.map(() => Math.random() * 60 + 10));
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="waveform-visualizer">
      {bars.map((height, i) => (
        <motion.div
          key={i}
          className="waveform-bar"
          animate={{ height: `${height}px` }}
          transition={{ duration: 0.1 }}
        />
      ))}
    </div>
  );
}
