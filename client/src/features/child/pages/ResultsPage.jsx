import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ConfettiAnimation from '../../../components/shared/ConfettiAnimation';
import Mascot from '../../../components/shared/Mascot';
import BadgeCard from '../../../components/shared/BadgeCard';

function StarDisplay({ count }) {
  return (
    <div className="flex justify-center gap-3 my-4">
      {[1, 2, 3].map((i) => (
        <motion.span
          key={i}
          className="text-5xl"
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: i <= count ? 1 : 0.6, rotate: 0, filter: i <= count ? 'none' : 'grayscale(1)' }}
          transition={{ delay: 0.3 + i * 0.15, type: 'spring', stiffness: 300 }}
        >
          ⭐
        </motion.span>
      ))}
    </div>
  );
}

export default function ResultsPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    navigate('/select-child');
    return null;
  }

  const { stars, xpEarned, newXp, leveledUp, newLevel, awardedBadges, lessonTitle, accuracy, childId } = state;
  const isPerfect = stars === 3;
  const mood = isPerfect ? 'celebrating' : stars >= 2 ? 'excited' : 'happy';

  const messages = {
    3: ['PERFECT! 🎉', 'Amazing work!', 'You are a star!'],
    2: ['Great job! 🌟', 'You did it!', 'Keep it up!'],
    1: ['Well done! 💛', 'Practice makes perfect!', 'You can do it!'],
  };
  const [headline, sub1, sub2] = messages[stars] || messages[1];

  return (
    <div className="child-ui min-h-screen flex flex-col items-center justify-center py-10 px-4">
      <ConfettiAnimation active={isPerfect} />

      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, type: 'spring' }}
      >
        <div className={`card-child text-center py-10 px-8 border-4 ${isPerfect ? 'border-brand-yellow' : 'border-brand-green'}`}>
          <Mascot mood={mood} size={100} className="mb-4" />

          <motion.h1
            className="text-5xl font-extrabold text-gray-900 mb-1"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{ fontFamily: 'Fredoka One' }}
          >
            {headline}
          </motion.h1>
          <p className="text-xl text-gray-600 mb-2">{sub1}</p>
          <p className="text-gray-500 mb-4">{lessonTitle}</p>

          <StarDisplay count={stars} />

          <motion.div
            className="bg-brand-yellow/20 rounded-3xl p-5 my-6 flex justify-around"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div className="text-center">
              <p className="text-3xl font-extrabold text-brand-orange">+{xpEarned}</p>
              <p className="text-sm text-gray-600 font-semibold">XP earned</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-extrabold text-brand-blue">{accuracy}%</p>
              <p className="text-sm text-gray-600 font-semibold">Accuracy</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-extrabold text-brand-green">{newXp}</p>
              <p className="text-sm text-gray-600 font-semibold">Total XP</p>
            </div>
          </motion.div>

          {leveledUp && (
            <motion.div
              className="bg-brand-purple/20 border-4 border-brand-purple rounded-3xl p-4 mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8, type: 'spring' }}
            >
              <p className="text-2xl font-extrabold text-brand-purple">🎊 LEVEL UP!</p>
              <p className="text-lg font-bold text-gray-800">You reached Level {newLevel}!</p>
            </motion.div>
          )}

          {awardedBadges && awardedBadges.length > 0 && (
            <div className="mb-6">
              <p className="text-lg font-bold text-gray-800 mb-3">🏅 New badges!</p>
              <div className="flex justify-center gap-4 flex-wrap">
                {awardedBadges.map((b) => (
                  <BadgeCard key={b.id} badge={b} earned earnedAt={new Date()} />
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col gap-3">
            <button
              onClick={() => navigate(`/learn/${childId}`)}
              className="btn-child-primary text-xl w-full"
            >
              🗺️ Continue Learning
            </button>
            <button
              onClick={() => navigate('/select-child')}
              className="btn-child bg-gray-100 text-gray-700 border-2 border-gray-300 text-lg w-full hover:bg-gray-200"
            >
              Switch learner
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
