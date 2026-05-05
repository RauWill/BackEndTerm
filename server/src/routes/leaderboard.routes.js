const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/leaderboard.controller');
const { authenticate } = require('../middleware/auth.middleware');

/**
 * @openapi
 * /leaderboard:
 *   get:
 *     tags: [Leaderboard]
 *     summary: Get XP leaderboard filtered by age group
 *     parameters:
 *       - in: query
 *         name: ageGroup
 *         schema:
 *           type: string
 *           enum: ['3-5', '6-8']
 *     responses:
 *       200: { description: Leaderboard data }
 */
router.get('/', authenticate, ctrl.get);

module.exports = router;
