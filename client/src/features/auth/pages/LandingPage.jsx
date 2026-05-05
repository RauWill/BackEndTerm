import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Mascot from '../../../components/shared/Mascot';

const FEATURES = [
  { icon: '🔤', title: 'Phonics', desc: 'Learn letter sounds through fun matching games' },
  { icon: '✏️', title: 'Handwriting', desc: 'Trace letters and build writing confidence' },
  { icon: '👁️', title: 'Sight Words', desc: 'Recognise common words at a glance' },
  { icon: '🖼️', title: 'Vocabulary', desc: 'Match words to colourful pictures' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 via-white to-blue-50 font-child">
      <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <div className="flex items-center gap-2 text-2xl font-extrabold text-blue-600">
          <span>📚</span> ABC Literacy
        </div>
        <div className="flex gap-3">
          <Link to="/login" className="btn-parent-secondary text-sm font-semibold">
            Sign In
          </Link>
          <Link to="/register" className="btn-parent-primary text-sm font-semibold">
            Get Started Free
          </Link>
        </div>
      </nav>

      <section className="text-center py-16 px-6 max-w-4xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.6 }}
        >
          <Mascot mood="celebrating" size={120} className="mb-6" />
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-4 leading-tight">
            Reading is an{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow to-brand-orange">
              Adventure!
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Help your child aged 3–8 discover the joy of reading through phonics, sight words,
            and fun games — all in a safe, colourful world.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="btn-child-primary text-xl px-10 py-4">
              🚀 Start Learning Free
            </Link>
            <Link to="/login" className="btn-child bg-white border-4 border-brand-blue text-brand-blue hover:bg-blue-50 text-xl px-10 py-4">
              I already have an account
            </Link>
          </div>
        </motion.div>
      </section>

      <section className="py-16 px-6 max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl font-extrabold text-center text-gray-900 mb-12"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          Everything children need to learn to read 🎉
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              className="card-child text-center hover:shadow-child-lg transition-shadow"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="text-5xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-extrabold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-16 px-6 bg-gradient-to-r from-brand-blue to-brand-purple">
        <div className="max-w-3xl mx-auto text-center text-white">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <div className="text-6xl mb-6">🏆</div>
            <h2 className="text-4xl font-extrabold mb-4">Gamified & Fun</h2>
            <p className="text-xl opacity-90 mb-8">
              Children earn XP, maintain daily streaks, unlock badges and compete on leaderboards.
              Learning has never felt so exciting!
            </p>
            <div className="flex justify-center gap-8 text-center">
              {[['⭐', 'Stars per lesson'], ['🔥', 'Daily streaks'], ['🏅', 'Badge rewards']].map(([emoji, label]) => (
                <div key={label}>
                  <div className="text-4xl mb-2">{emoji}</div>
                  <p className="text-sm font-semibold opacity-90">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-6 bg-brand-yellow/20">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <div className="text-5xl mb-4">👨‍👩‍👧</div>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Parents stay in the loop</h2>
            <p className="text-lg text-gray-600 mb-8">
              Track your child's progress with detailed charts, lesson history, and instant notifications
              when they earn badges or complete lessons.
            </p>
            <Link to="/register" className="btn-child-yellow text-xl px-10 py-4">
              Create a free account →
            </Link>
          </motion.div>
        </div>
      </section>

      <footer className="text-center py-8 text-gray-400 text-sm border-t border-gray-100">
        <p>© 2025 ABC Literacy Platform · Built with ❤️ for young learners</p>
      </footer>
    </div>
  );
}
