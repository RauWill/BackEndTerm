import { motion } from 'framer-motion';

export default function ProgressBar({ value, max = 100, color = 'blue', height = 'h-3', showLabel = false, className = '' }) {
  const percentage = Math.min(100, Math.max(0, max > 0 ? Math.round((value / max) * 100) : 0));

  const colors = {
    blue: 'bg-blue-500',
    green: 'bg-brand-green',
    yellow: 'bg-brand-yellow',
    red: 'bg-brand-red',
    purple: 'bg-brand-purple',
  };

  return (
    <div className={`w-full ${className}`}>
      <div className={`w-full ${height} bg-gray-200 rounded-full overflow-hidden`}>
        <motion.div
          className={`${height} ${colors[color]} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
      {showLabel && (
        <p className="text-xs text-gray-500 mt-1 text-right">{percentage}%</p>
      )}
    </div>
  );
}
