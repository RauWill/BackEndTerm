import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const COLORS = ['#EF4444', '#3B82F6', '#FBBF24', '#22C55E', '#A855F7', '#F97316', '#EC4899'];

function ConfettiPiece({ color, x, delay }) {
  return (
    <motion.div
      className="absolute top-0 rounded-sm pointer-events-none"
      style={{ left: `${x}%`, width: 10, height: 14, backgroundColor: color, originX: 0.5 }}
      initial={{ y: -20, rotate: 0, opacity: 1 }}
      animate={{
        y: typeof window !== 'undefined' ? window.innerHeight + 20 : 800,
        rotate: 720,
        opacity: [1, 1, 0],
      }}
      transition={{ duration: 2 + Math.random(), delay, ease: 'easeIn' }}
    />
  );
}

export default function ConfettiAnimation({ active, count = 50 }) {
  const pieces = Array.from({ length: count }, (_, i) => ({
    id: i,
    color: COLORS[i % COLORS.length],
    x: Math.random() * 100,
    delay: Math.random() * 0.8,
  }));

  return (
    <AnimatePresence>
      {active && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {pieces.map((p) => (
            <ConfettiPiece key={p.id} color={p.color} x={p.x} delay={p.delay} />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
