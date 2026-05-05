const leaderboardService = require('../services/leaderboard.service');
const { success } = require('../utils/response.utils');

const get = async (req, res, next) => {
  try {
    const ageGroup = req.query.ageGroup || '3-5';
    const data = await leaderboardService.getLeaderboard(ageGroup);
    return success(res, data);
  } catch (err) {
    next(err);
  }
};

module.exports = { get };
