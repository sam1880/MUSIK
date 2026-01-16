import { useDroppable } from '@dnd-kit/core';
import { motion } from 'framer-motion';
import { Sound } from '@/types';

interface DrumPadProps {
  id: number;
  isActive: boolean;
  assignedSound: Sound | null;
  onClick: () => void;
}

export default function DrumPad({ id, isActive, assignedSound, onClick }: DrumPadProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: `character-${id}`,
  });

  return (
    <motion.div
      ref={setNodeRef}
      onClick={onClick}
      style={{
        height: '44px',
        borderRadius: '6px',
        border: isActive && assignedSound
          ? `2px solid ${assignedSound.color}`
          : isOver
          ? '2px solid #51CF66'
          : '2px solid #555',
        background: isActive && assignedSound
          ? `linear-gradient(135deg, ${assignedSound.color} 0%, ${assignedSound.color}dd 100%)`
          : 'linear-gradient(135deg, #3A3A3A 0%, #222 100%)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '20px',
        color: isActive && assignedSound ? 'white' : '#888',
        transition: 'all 0.1s ease',
        boxShadow: isActive && assignedSound
          ? `0 0 12px ${assignedSound.color}80, 0 2px 6px rgba(0, 0, 0, 0.5), inset 0 -1px 4px rgba(0, 0, 0, 0.3)`
          : 'inset 0 1px 2px rgba(255, 255, 255, 0.1), inset 0 -1px 2px rgba(0, 0, 0, 0.4), 0 2px 4px rgba(0, 0, 0, 0.3)',
        transform: isActive && assignedSound ? 'translateY(-2px)' : 'translateY(0)',
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onMouseEnter={(e) => {
        if (!isActive || !assignedSound) {
          e.currentTarget.style.transform = 'translateY(-1px)';
          e.currentTarget.style.borderColor = '#777';
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive || !assignedSound) {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.borderColor = '#555';
        }
      }}
    >
      {assignedSound ? assignedSound.icon : '○'}
    </motion.div>
  );
}
