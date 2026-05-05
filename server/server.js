require('dotenv').config();
const http = require('http');
const { Server } = require('socket.io');
const { createApp } = require('./src/app');
const { initSocket, emitNotification } = require('./src/socket/notifications.socket');
const streakJob = require('./src/jobs/streakEvaluator.job');
const prisma = require('./src/config/database');

const PORT = process.env.PORT || 5000;

const app = createApp();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  },
});

initSocket(io);
const emit = emitNotification(io);
app.set('emitNotification', emit);

streakJob.start(emit);

const start = async () => {
  try {
    await prisma.$connect();
    console.log('Database connected');
    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`Swagger docs: http://localhost:${PORT}/docs`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
};

const shutdown = async () => {
  console.log('Shutting down gracefully...');
  await prisma.$disconnect();
  server.close(() => process.exit(0));
};

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

start();
