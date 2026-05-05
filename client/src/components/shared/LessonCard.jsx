import { motion } from 'framer-motion';
import { DIFFICULTY_COLORS } from '../../utils/formatters';

function Stars({ count }) {
  return (
    <span className="text-lg" aria-label={`${count} stars`}>
      {'⭐'.repeat(count)}{'☆'.repeat(3 - count)}
    </span>
  );
}

export default function LessonCard({ lesson, progress, isLocked, isActive, onClick }) {
  const isCompleted = progress?.completedAt;
  const stars = progress?.stars || 0;

  let nodeClass = 'node-locked';
  if (isCompleted) nodeClass = 'node-complete';
  else if (isActive) nodeClass = 'node-active';

  return (
    <motion.button
      onClick={!isLocked ? onClick : undefined}
      disabled={isLocked}
      className={`card-child w-full text-left transition-all ${
        isLocked ? 'opacity-50 cursor-not-allowed' : 'card-child-hover'
      }`}
      whileHover={!isLocked ? { scale: 1.02 } : {}}
      whileTap={!isLocked ? { scale: 0.98 } : {}}
      aria-label={isLocked ? `${lesson.title} — locked` : lesson.title}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            {isCompleted && <span className="text-lg">✅</span>}
            {isActive && !isCompleted && <span className="text-lg animate-bounce-slow">▶️</span>}
            {isLocked && <span className="text-lg">🔒</span>}
            <h3 className="font-bold text-gray-900 text-base truncate">{lesson.title}</h3>
          </div>
          {lesson.description && (
            <p className="text-sm text-gray-500 line-clamp-2">{lesson.description}</p>
          )}
          <div className="flex items-center gap-3 mt-3">
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${DIFFICULTY_COLORS[lesson.difficulty]}`}>
              {lesson.difficulty}
            </span>
            <span className="text-xs text-gray-500">⚡ {lesson.xpReward} XP</span>
            {lesson._count && (
              <span className="text-xs text-gray-500">📝 {lesson._count.exercises} exercises</span>
            )}
          </div>
        </div>
        {isCompleted && (
          <div className="shrink-0 text-right">
            <Stars count={stars} />
          </div>
        )}
      </div>
    </motion.button>
  );
}
