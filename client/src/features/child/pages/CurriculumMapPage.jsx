import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getUnits } from '../../../services/curriculum.api';
import { getChildProgress } from '../../../services/children.api';
import Spinner from '../../../components/ui/Spinner';
import Mascot from '../../../components/shared/Mascot';
import { AVATARS } from '../../../utils/formatters';

function UnitSection({ unit, lessons, completedIds, activeId, onLessonClick }) {
  const completedCount = lessons.filter((l) => completedIds.has(l.id)).length;

  return (
    <div className="mb-12">
      <div className="flex items-center gap-3 mb-6 px-4">
        <div className="flex-1 h-1 bg-gradient-to-r from-brand-yellow to-brand-orange rounded-full" />
        <div className="text-center">
          <h2 className="text-xl font-extrabold text-gray-900">{unit.title}</h2>
          <p className="text-sm text-gray-500">{completedCount}/{lessons.length} completed</p>
        </div>
        <div className="flex-1 h-1 bg-gradient-to-l from-brand-yellow to-brand-orange rounded-full" />
      </div>

      <div className="flex flex-col items-center gap-4">
        {lessons.map((lesson, i) => {
          const isCompleted = completedIds.has(lesson.id);
          const isActive = lesson.id === activeId;
          const isLocked = i > 0 && !completedIds.has(lessons[i - 1]?.id);

          return (
            <motion.div
              key={lesson.id}
              className="flex items-center gap-4 w-full max-w-md"
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              {i % 2 === 0 ? <div className="flex-1" /> : null}
              <motion.button
                onClick={() => !isLocked && onLessonClick(lesson)}
                disabled={isLocked}
                className={`w-72 rounded-3xl p-5 text-left shadow-md transition-all border-4 ${
                  isCompleted
                    ? 'bg-brand-green border-green-600 text-white'
                    : isActive
                    ? 'bg-brand-yellow border-yellow-500 text-gray-900 animate-pulse'
                    : isLocked
                    ? 'bg-gray-200 border-gray-300 text-gray-400 cursor-not-allowed opacity-60'
                    : 'bg-white border-brand-blue text-gray-900 hover:shadow-child-lg cursor-pointer'
                }`}
                whileHover={!isLocked ? { scale: 1.04 } : {}}
                whileTap={!isLocked ? { scale: 0.96 } : {}}
                aria-label={isLocked ? `${lesson.title} — locked` : lesson.title}
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">
                    {isCompleted ? '✅' : isLocked ? '🔒' : isActive ? '⭐' : '📖'}
                  </span>
                  <div>
                    <p className="font-bold text-base leading-tight">{lesson.title}</p>
                    <p className="text-xs opacity-80 mt-0.5">⚡ {lesson.xpReward} XP · {lesson._count?.exercises || 0} exercises</p>
                  </div>
                </div>
              </motion.button>
              {i % 2 !== 0 ? <div className="flex-1" /> : null}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default function CurriculumMapPage() {
  const { childId } = useParams();
  const navigate = useNavigate();
  const [units, setUnits] = useState([]);
  const [completedIds, setCompletedIds] = useState(new Set());
  const [activeChild, setActiveChild] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = sessionStorage.getItem('activeChild');
    if (stored) setActiveChild(JSON.parse(stored));

    const load = async () => {
      try {
        const [unitsRes, progressRes] = await Promise.all([
          getUnits({ limit: 100 }),
          getChildProgress(childId),
        ]);
        setUnits(unitsRes.data.units);
        const ids = new Set(
          progressRes.data.data.history.map((h) => h.lessonId)
        );
        setCompletedIds(ids);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [childId]);

  if (loading) {
    return (
      <div className="child-ui min-h-screen flex items-center justify-center">
        <Spinner size="xl" color="yellow" />
      </div>
    );
  }

  const getActiveLessonId = () => {
    for (const unit of units) {
      const lessons = unit.lessons || [];
      for (const lesson of lessons) {
        if (!completedIds.has(lesson.id)) return lesson.id;
      }
    }
    return null;
  };
  const activeLessonId = getActiveLessonId();

  return (
    <div className="child-ui min-h-screen py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          {activeChild && (
            <div className="flex items-center gap-3">
              <div className="text-4xl">{AVATARS[activeChild.avatar] || '🦉'}</div>
              <div>
                <p className="font-extrabold text-gray-900 text-lg">{activeChild.name}</p>
                <p className="text-sm text-gray-500">⚡ {activeChild.xpPoints} XP · 🔥 {activeChild.dailyStreak} day streak</p>
              </div>
            </div>
          )}
          <div className="flex gap-2">
            <button onClick={() => navigate(`/learn/${childId}/badges`)} className="btn-child bg-brand-yellow/20 text-gray-800 border-2 border-brand-yellow text-sm py-2 px-4 min-h-[44px]">
              🏅 Badges
            </button>
            <button onClick={() => navigate(`/learn/${childId}/leaderboard`)} className="btn-child bg-brand-purple/20 text-gray-800 border-2 border-brand-purple text-sm py-2 px-4 min-h-[44px]">
              🏆 Ranks
            </button>
            <button onClick={() => navigate('/select-child')} className="btn-child bg-gray-100 text-gray-600 border-2 border-gray-300 text-sm py-2 px-4 min-h-[44px]">
              👤 Switch
            </button>
          </div>
        </div>

        <div className="text-center mb-10">
          <Mascot mood="happy" size={80} />
          <h1 className="text-4xl font-extrabold text-gray-900 mt-3" style={{ fontFamily: 'Fredoka One' }}>
            Your Learning Map! 🗺️
          </h1>
        </div>

        {units.map((unit) => (
          <UnitSection
            key={unit.id}
            unit={unit}
            lessons={unit.lessons || []}
            completedIds={completedIds}
            activeId={activeLessonId}
            onLessonClick={(lesson) => navigate(`/learn/${childId}/lesson/${lesson.id}`)}
          />
        ))}
      </div>
    </div>
  );
}
