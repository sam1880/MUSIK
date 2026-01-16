import { motion } from 'framer-motion';

interface FloatingShapeProps {
  type: 'triangle' | 'circle' | 'square';
  delay: number;
  top: number;
  left?: number;
  right?: number;
}

function FloatingShape({ type, delay, top, left, right }: FloatingShapeProps) {
  return (
    <motion.div
      className={`absolute pointer-events-none shape-${type}`}
      style={{ top: `${top}%`, left: left ? `${left}%` : undefined, right: right ? `${right}%` : undefined }}
      animate={{
        y: [-20, 20, -20],
        rotate: [0, 10, 0],
        opacity: [0.2, 0.4, 0.2],
      }}
      transition={{
        duration: 8 + delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}

export default function FloatingShapes() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <FloatingShape type="triangle" delay={0} top={20} left={10} />
      <FloatingShape type="circle" delay={2} top={60} right={15} />
      <FloatingShape type="square" delay={4} top={40} right={30} />
    </div>
  );
}
