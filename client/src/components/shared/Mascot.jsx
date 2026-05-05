import { motion } from 'framer-motion';

export default function Mascot({ mood = 'happy', size = 120, className = '', animate = true }) {
  const expressions = {
    happy: { eyes: '◕‿◕', color: '#FBBF24', cheeks: true },
    excited: { eyes: '★‿★', color: '#F97316', cheeks: true },
    thinking: { eyes: '◔_◔', color: '#3B82F6', cheeks: false },
    celebrating: { eyes: '★‿★', color: '#A855F7', cheeks: true },
    sad: { eyes: '◕︵◕', color: '#94A3B8', cheeks: false },
  };

  const { color, cheeks } = expressions[mood] || expressions.happy;

  const emojiMap = {
    happy: '😊',
    excited: '🤩',
    thinking: '🤔',
    celebrating: '🥳',
    sad: '😢',
  };

  return (
    <motion.div
      className={`flex items-center justify-center select-none ${className}`}
      style={{ fontSize: size, lineHeight: 1 }}
      animate={animate ? { y: [0, -8, 0] } : {}}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      {emojiMap[mood] || '😊'}
    </motion.div>
  );
}

export function MascotMessage({ mood = 'happy', message, size = 80 }) {
  return (
    <div className="flex items-end gap-3">
      <Mascot mood={mood} size={size} />
      {message && (
        <motion.div
          className="bg-white rounded-3xl rounded-bl-sm px-5 py-3 shadow-child border-2 border-yellow-200 max-w-xs"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', delay: 0.2 }}
        >
          <p className="font-bold text-gray-800 text-lg leading-snug">{message}</p>
        </motion.div>
      )}
    </div>
  );
}
