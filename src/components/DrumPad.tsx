import { useDroppable } from '@dnd-kit/core';
import { motion } from 'framer-motion';
import { Sound } from '@/types';

interface DrumPadProps {
  id: number;
  sound: Sound;
  isActive: boolean;
  assignedSound: Sound | null;
  onClick: () => void;
}

export default function DrumPad({ id, sound, isActive, assignedSound, onClick }: DrumPadProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: `character-${id}`,
  });

  const getLabel = () => {
    if (assignedSound) return assignedSound.name.toUpperCase();
    return sound.name.toUpperCase();
  };

  return (
    <motion.div
      ref={setNodeRef}
      onClick={onClick}
      className={`
        drum-pad ${sound.category} ${isActive ? 'active' : 'inactive'}
        ${isOver ? 'drag-over' : ''}
      `}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      animate={{
        y: isActive ? -4 : 0,
        boxShadow: isActive
          ? [
              '0 0 20px var(--pad-glow)',
              '0 0 40px var(--pad-glow)',
              '0 0 20px var(--pad-glow)',
            ]
          : 'none',
      }}
      transition={{
        y: { duration: 0.2 },
        boxShadow: { repeat: Infinity, duration: 0.5 },
      }}
    >
      <div className="drum-pad-content">
        <span className="drum-pad-icon">{sound.icon}</span>
        <span className="drum-pad-label">{getLabel()}</span>
      </div>
    </motion.div>
  );
}
