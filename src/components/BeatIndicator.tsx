import { motion } from 'framer-motion';
import { useAudioContext } from '@/contexts/AudioContext';

export default function BeatIndicator() {
  const { state } = useAudioContext();
  const { currentBeat, isPlaying } = state;

  return (
    <div className="flex justify-center gap-4 mb-8">
      {[0, 1, 2, 3].map((beat) => {
        const isCurrentBeat = currentBeat === beat && isPlaying;
        return (
          <motion.div
            key={beat}
            className="w-4 h-4 rounded-full bg-[#51CF66]"
            animate={{
              scale: isCurrentBeat ? 1.5 : 1,
              opacity: isCurrentBeat ? 1 : 0.3,
            }}
            transition={{ duration: 0.1 }}
          />
        );
      })}
    </div>
  );
}
