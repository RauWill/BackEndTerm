const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const { errorHandler, notFound } = require('./middleware/errorHandler.middleware');

const authRoutes = require('./routes/auth.routes');
const parentRoutes = require('./routes/parent.routes');
const childRoutes = require('./routes/child.routes');
const unitRoutes = require('./routes/unit.routes');
const lessonRoutes = require('./routes/lesson.routes');
const exerciseRoutes = require('./routes/exercise.routes');
const notificationRoutes = require('./routes/notification.routes');
const leaderboardRoutes = require('./routes/leaderboard.routes');
const adminRoutes = require('./routes/admin.routes');

const createApp = () => {
  const app = express();

  app.use(helmet());
  app.use(compression());
  app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  }));
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true }));

  if (process.env.NODE_ENV !== 'test') {
    app.use(morgan('combined'));
  }

  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    message: { success: false, message: 'Too many requests, please try again later' },
  });
  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    message: { success: false, message: 'Too many auth attempts, please try again later' },
  });

  app.use('/api/', limiter);
  app.use('/api/v1/auth', authLimiter);

  app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  app.get('/health', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

  app.use('/api/v1/auth', authRoutes);
  app.use('/api/v1/parents', parentRoutes);
  app.use('/api/v1/children', childRoutes);
  app.use('/api/v1/units', unitRoutes);
  app.use('/api/v1/lessons', lessonRoutes);
  app.use('/api/v1/lessons', exerciseRoutes);
  app.use('/api/v1/exercises', exerciseRoutes);
  app.use('/api/v1/notifications', notificationRoutes);
  app.use('/api/v1/leaderboard', leaderboardRoutes);
  app.use('/api/v1/admin', adminRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
};

module.exports = { createApp };
