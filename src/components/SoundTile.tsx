import { useDraggable } from '@dnd-kit/core';
import { motion } from 'framer-motion';
import { Sound } from '@/types';

interface SoundTileProps {
  sound: Sound;
}

export default function SoundTile({ sound }: SoundTileProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: sound.id,
    data: sound,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  const colorMap: Record<string, string> = {
    drums: 'border-[#FF6B6B] bg-gradient-to-br from-[#1A1A2E] to-[#FF6B6B20]',
    bass: 'border-[#4ECDC4] bg-gradient-to-br from-[#1A1A2E] to-[#4ECDC420]',
    melody: 'border-[#95E1D3] bg-gradient-to-br from-[#1A1A2E] to-[#95E1D320]',
    vocal: 'border-[#F38181] bg-gradient-to-br from-[#1A1A2E] to-[#F3818120]',
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`
        w-24 h-24 rounded-xl border-2
        flex flex-col items-center justify-center gap-2
        cursor-grab active:cursor-grabbing
        transition-all select-none
        ${colorMap[sound.category] || 'border-[#3A3A5C] bg-[#1A1A2E]'}
      `}
      whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(78, 205, 196, 0.3)' }}
      whileTap={{ scale: 0.95 }}
      animate={{ opacity: isDragging ? 0.5 : 1 }}
    >
      <span className="text-3xl">{sound.icon}</span>
      <span className="text-xs font-medium text-[#B8B8D1]">{sound.name}</span>
    </motion.div>
  );
}
