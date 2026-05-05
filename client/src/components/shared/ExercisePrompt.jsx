import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EXERCISE_ICONS, EXERCISE_LABELS } from '../../utils/formatters';

function FeedbackOverlay({ correct }) {
  return (
    <motion.div
      className={`absolute inset-0 rounded-3xl flex items-center justify-center z-10 ${
        correct ? 'bg-green-500/20' : 'bg-red-500/10'
      }`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="text-8xl"
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.3, 1] }}
        transition={{ duration: 0.4 }}
      >
        {correct ? '✅' : '💛'}
      </motion.div>
    </motion.div>
  );
}

export default function ExercisePrompt({ exercise, onAnswer, disabled }) {
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const options = exercise.options ? JSON.parse(exercise.options) : [];

  useEffect(() => {
    setSelected(null);
    setFeedback(null);
  }, [exercise.id]);

  const handleSelect = async (option) => {
    if (disabled || selected) return;
    setSelected(option);
    const startTime = Date.now();
    const isCorrect = option.toLowerCase().trim() === exercise.answer.toLowerCase().trim();
    setFeedback(isCorrect ? 'correct' : 'wrong');
    await onAnswer({ answer: option, timeTaken: Date.now() - startTime, isCorrect });
  };

  const optionClass = (opt) => {
    if (!selected) return 'exercise-option';
    if (opt === exercise.answer) return 'exercise-option exercise-option-correct';
    if (opt === selected && selected !== exercise.answer) return 'exercise-option exercise-option-wrong';
    return 'exercise-option opacity-50';
  };

  if (exercise.type === 'HANDWRITING') {
    return (
      <div className="flex flex-col items-center gap-6">
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-700 mb-4">Trace the letter</p>
          <div className="text-[160px] font-bold text-brand-blue leading-none select-none" style={{ fontFamily: 'Fredoka One' }}>
            {exercise.answer}
          </div>
        </div>
        <p className="text-gray-500 text-lg">Practise writing this letter on paper, then tap Done!</p>
        <button
          onClick={() => { setFeedback('correct'); onAnswer({ answer: exercise.answer, timeTaken: 5000, isCorrect: true }); }}
          className="btn-child-primary"
          disabled={disabled || !!selected}
        >
          ✅ Done!
        </button>
      </div>
    );
  }

  return (
    <div className="relative">
      <AnimatePresence>
        {feedback && <FeedbackOverlay correct={feedback === 'correct'} />}
      </AnimatePresence>

      <div className="mb-2 flex items-center gap-2">
        <span className="text-2xl">{EXERCISE_ICONS[exercise.type]}</span>
        <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
          {EXERCISE_LABELS[exercise.type]}
        </span>
      </div>

      <h2 className="text-3xl font-extrabold text-gray-900 mb-8 leading-snug">
        {exercise.question}
      </h2>

      {exercise.imageUrl && (
        <img
          src={exercise.imageUrl}
          alt="Exercise visual"
          className="w-48 h-48 object-contain rounded-2xl mx-auto mb-6"
          loading="lazy"
        />
      )}

      <div className="grid grid-cols-2 gap-4">
        {options.map((opt, i) => (
          <motion.button
            key={i}
            onClick={() => handleSelect(opt)}
            disabled={disabled || !!selected}
            className={optionClass(opt)}
            whileHover={!selected ? { scale: 1.03 } : {}}
            whileTap={!selected ? { scale: 0.97 } : {}}
          >
            {opt}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
