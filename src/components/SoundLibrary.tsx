import { useDraggable } from '@dnd-kit/core';
import { motion } from 'framer-motion';
import { SOUNDS } from '@/data/sounds';
import { Sound } from '@/types';

function SoundTile({ sound }: { sound: Sound }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: sound.id,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        opacity: isDragging ? 0.5 : 1,
      }
    : {};

  return (
    <motion.div
      ref={setNodeRef}
      style={{
        ...style,
        width: '40px',
        height: '40px',
        borderRadius: '6px',
        border: `2px solid ${sound.color}`,
        background: `linear-gradient(135deg, ${sound.color} 0%, ${sound.color}dd 100%)`,
        cursor: 'grab',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1px',
        fontSize: '16px', // Smaller icon
        color: 'white',
        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.3)',
        userSelect: 'none',
        flexShrink: 0,
      }}
      {...listeners}
      {...attributes}
      whileHover={{ scale: 1.1, boxShadow: `0 4px 12px ${sound.color}80` }}
      whileTap={{ scale: 0.95 }}
    >
      <span>{sound.icon}</span>
      <span style={{ fontSize: '7px', fontWeight: '700' }}>{sound.name}</span>
    </motion.div>
  );
}

export default function SoundLibrary() {
  return (
    <div
      style={{
        position: 'absolute',
        left: '-120px', // Increased distance from keyboard to prevent overlapping
        top: 0, // Align with top of keyboard
        height: '100%', // Match keyboard height
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        padding: '10px',
        background: 'linear-gradient(135deg, #2D2D4A 0%, #3A3A5C 100%)',
        borderRadius: '12px',
        border: '2px solid #4A4A6E',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4)',
        zIndex: 20,
        overflow: 'visible', // Allow hover scale effect to show
      }}
    >
      <div
        style={{
          fontSize: '10px',
          fontWeight: '700',
          color: '#B8B8D1',
          marginBottom: '4px',
          textAlign: 'center',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          flexShrink: 0,
        }}
      >
        Sounds
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)', // Two columns
          gap: '6px',
          flex: 1,
          overflow: 'visible', // Allow hover scale effect to show
        }}
      >
        {SOUNDS.map((sound) => (
          <SoundTile key={sound.id} sound={sound} />
        ))}
      </div>
    </div>
  );
}
