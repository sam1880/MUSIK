import { useDroppable } from '@dnd-kit/core';
import { motion } from 'framer-motion';
import { useAudioContext } from '@/contexts/AudioContext';
import { Sound } from '@/types';

interface CharacterSlotProps {
  id: number;
  sound: Sound | null;
  isActive: boolean;
}

export default function CharacterSlot({ id, sound, isActive }: CharacterSlotProps) {
  const { removeSound } = useAudioContext();
  const { setNodeRef, isOver } = useDroppable({
    id: `character-${id}`,
  });

  const handleClick = () => {
    if (isActive) {
      removeSound(id);
    }
  };

  const getColorClass = () => {
    if (!sound) return 'border-dashed border-[#3A3A5C]';
    const colorMap: Record<string, string> = {
      drums: 'border-[#FF6B6B]',
      bass: 'border-[#4ECDC4]',
      melody: 'border-[#95E1D3]',
      vocal: 'border-[#F38181]',
    };
    return colorMap[sound.category] || 'border-[#3A3A5C]';
  };

  return (
    <motion.div
      ref={setNodeRef}
      onClick={handleClick}
      className={`
        w-[140px] h-[140px] rounded-2xl border-3
        bg-[#25254A] flex flex-col items-center justify-center
        cursor-pointer transition-all relative
        ${getColorClass()}
        ${isOver ? 'bg-[#51CF6640] border-[#51CF66] scale-105' : ''}
        ${isActive ? 'shadow-lg' : ''}
      `}
      whileHover={{ scale: 1.05, y: -4 }}
      animate={{
        scale: isActive ? [1, 1.05, 1] : 1,
        boxShadow: isActive
          ? ['0 0 0px rgba(81,207,102,0)', '0 0 20px rgba(81,207,102,0.5)', '0 0 0px rgba(81,207,102,0)']
          : '0 0 0px rgba(81,207,102,0)',
      }}
      transition={{
        scale: { repeat: Infinity, duration: 0.5 },
        boxShadow: { repeat: Infinity, duration: 0.5 },
      }}
    >
      <div className="absolute top-2 left-2 w-6 h-6 rounded-full bg-[#1A1A2E] flex items-center justify-center text-xs font-bold text-[#6C6C8E]">
        {id}
      </div>
      
      {sound ? (
        <div className="flex flex-col items-center gap-2">
          <span className="text-4xl">{sound.icon}</span>
          <span className="text-sm font-medium">{sound.name}</span>
          {isActive && (
            <span className="text-xs text-[#51CF66]">● Playing</span>
          )}
        </div>
      ) : (
        <div className="text-center">
          <div className="text-2xl mb-2">👤</div>
          <p className="text-xs text-[#6C6C8E]">Drop sound here</p>
          <p className="text-xs text-[#6C6C8E] mt-1">or click to remove</p>
        </div>
      )}
    </motion.div>
  );
}
