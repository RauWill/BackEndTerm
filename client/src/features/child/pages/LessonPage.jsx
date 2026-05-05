import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getLesson } from '../../../services/curriculum.api';
import { submitExercise, completeLesson } from '../../../services/curriculum.api';
import ExercisePrompt from '../../../components/shared/ExercisePrompt';
import ProgressBar from '../../../components/shared/ProgressBar';
import Spinner from '../../../components/ui/Spinner';
import Mascot from '../../../components/shared/Mascot';

export default function LessonPage() {
  const { childId, lessonId } = useParams();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [mascotMood, setMascotMood] = useState('happy');
  const startTime = useRef(Date.now());

  const activeChild = JSON.parse(sessionStorage.getItem('activeChild') || '{}');

  useEffect(() => {
    getLesson(lessonId)
      .then((res) => {
        setLesson(res.data.data);
        startTime.current = Date.now();
      })
      .finally(() => setLoading(false));
  }, [lessonId]);

  const handleAnswer = async ({ answer, timeTaken, isCorrect }) => {
    const exercise = lesson.exercises[currentIndex];
    setMascotMood(isCorrect ? 'excited' : 'thinking');

    try {
      await submitExercise(exercise.id, {
        childId,
        answer,
        timeTaken,
      });
    } catch {}

    setResults((prev) => [...prev, { isCorrect, timeTaken }]);

    await new Promise((r) => setTimeout(r, 1200));
    setMascotMood('happy');

    if (currentIndex + 1 >= lesson.exercises.length) {
      await finishLesson([...results, { isCorrect, timeTaken }]);
    } else {
      setCurrentIndex((i) => i + 1);
    }
  };

  const finishLesson = async (allResults) => {
    setSubmitting(true);
    const correct = allResults.filter((r) => r.isCorrect).length;
    const accuracy = allResults.length > 0 ? correct / allResults.length : 0;
    const timeSpent = Math.round((Date.now() - startTime.current) / 1000);

    try {
      const res = await completeLesson(lessonId, {
        childId,
        accuracy,
        timeSpent,
      });
      navigate(`/learn/${childId}/results`, {
        state: {
          stars: res.data.data.stars,
          xpEarned: res.data.data.xpEarned,
          newXp: res.data.data.newXp,
          leveledUp: res.data.data.leveledUp,
          newLevel: res.data.data.newLevel,
          awardedBadges: res.data.data.awardedBadges,
          lessonTitle: lesson.title,
          accuracy: Math.round(accuracy * 100),
          childId,
        },
        replace: true,
      });
    } catch {
      navigate(`/learn/${childId}`);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="child-ui min-h-screen flex items-center justify-center">
        <Spinner size="xl" color="yellow" />
      </div>
    );
  }

  if (!lesson || lesson.exercises.length === 0) {
    return (
      <div className="child-ui min-h-screen flex flex-col items-center justify-center gap-6 p-8">
        <div className="text-6xl">😕</div>
        <h2 className="text-3xl font-extrabold text-gray-900">No exercises found</h2>
        <button onClick={() => navigate(`/learn/${childId}`)} className="btn-child-primary">
          Go back to map
        </button>
      </div>
    );
  }

  const currentExercise = lesson.exercises[currentIndex];
  const progress = ((currentIndex) / lesson.exercises.length) * 100;

  return (
    <div className="child-ui min-h-screen flex flex-col">
      <div className="bg-white border-b-4 border-brand-yellow px-4 py-3">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate(`/learn/${childId}`)}
            className="text-gray-400 hover:text-gray-700 transition text-2xl leading-none min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Exit lesson"
          >
            ✕
          </button>
          <div className="flex-1">
            <div className="flex justify-between text-sm text-gray-500 font-semibold mb-1">
              <span>{lesson.title}</span>
              <span>{currentIndex} of {lesson.exercises.length}</span>
            </div>
            <ProgressBar value={progress} max={100} color="yellow" height="h-4" />
          </div>
          <Mascot mood={mascotMood} size={48} animate={false} />
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.3 }}
            >
              {submitting ? (
                <div className="flex flex-col items-center gap-4 py-16">
                  <Spinner size="xl" color="yellow" />
                  <p className="text-2xl font-bold text-gray-700">Saving your results...</p>
                </div>
              ) : (
                <ExercisePrompt
                  exercise={currentExercise}
                  onAnswer={handleAnswer}
                  disabled={submitting}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
