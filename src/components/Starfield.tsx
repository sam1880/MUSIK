import { useState, useEffect } from 'react';

interface StarProps {
  x: number;
  y: number;
  size: number;
  delay: number;
}

function Star({ x, y, size, delay }: StarProps) {
  const [opacity, setOpacity] = useState(0.3);

  useEffect(() => {
    const interval = setInterval(() => {
      setOpacity((prev) => (prev === 0.3 ? 1 : 0.3));
    }, 1000 + delay * 500);

    return () => clearInterval(interval);
  }, [delay]);

  return (
    <div
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        background: 'white',
        boxShadow: '0 0 10px rgba(255, 255, 255, 0.8)',
        opacity,
        transition: 'opacity 1s ease-in-out',
      }}
    />
  );
}

export default function Starfield() {
  const stars = Array.from({ length: 60 }, () => ({
    x: Math.random() * 100,
    y: Math.random() * 60,
    size: Math.random() * 2 + 1.5,
    delay: Math.random() * 2,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {stars.map((star, i) => (
        <Star key={i} {...star} />
      ))}
    </div>
  );
}
