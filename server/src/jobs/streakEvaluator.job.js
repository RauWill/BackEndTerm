const cron = require('node-cron');
const { evaluateDailyStreaks } = require('../services/gamification.service');

let emitFn = null;

const start = (emit) => {
  emitFn = emit;
  cron.schedule('0 1 * * *', async () => {
    try {
      await evaluateDailyStreaks(emitFn);
      console.log('[Cron] Daily streak evaluation completed');
    } catch (err) {
      console.error('[Cron] Streak evaluation failed:', err.message);
    }
  });
  console.log('[Cron] Streak evaluator job scheduled (daily at 01:00)');
};

module.exports = { start };
