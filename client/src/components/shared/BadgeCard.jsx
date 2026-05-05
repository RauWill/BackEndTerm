import { motion } from 'framer-motion';
import { formatDate } from '../../utils/formatters';

export default function BadgeCard({ badge, earned, earnedAt }) {
  return (
    <motion.div
      className={`card-child text-center flex flex-col items-center gap-3 ${
        earned ? '' : 'opacity-50 grayscale'
      }`}
      initial={earned ? { scale: 0, rotate: -10 } : {}}
      animate={earned ? { scale: 1, rotate: 0 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      whileHover={earned ? { scale: 1.05 } : {}}
    >
      <div
        className={`text-5xl p-3 rounded-2xl ${
          earned ? 'bg-yellow-50 ring-4 ring-yellow-300' : 'bg-gray-100'
        }`}
      >
        {badge.iconEmoji}
      </div>
      <div>
        <h3 className="font-bold text-gray-900 text-sm">{badge.name}</h3>
        <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{badge.description}</p>
        {earned && earnedAt && (
          <p className="text-xs text-yellow-600 font-semibold mt-1">✨ {formatDate(earnedAt)}</p>
        )}
        {!earned && (
          <p className="text-xs text-gray-400 mt-1">🔒 Locked</p>
        )}
      </div>
    </motion.div>
  );
}
