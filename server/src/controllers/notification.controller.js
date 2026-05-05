const notificationService = require('../services/notification.service');
const { success, noContent } = require('../utils/response.utils');

const getAll = async (req, res, next) => {
  try {
    const data = await notificationService.getByUser(req.user.id, req.query);
    return res.status(200).json({ success: true, ...data });
  } catch (err) {
    next(err);
  }
};

const markRead = async (req, res, next) => {
  try {
    if (req.params.id === 'all') {
      await notificationService.markAllRead(req.user.id);
    } else {
      await notificationService.markRead(req.params.id, req.user.id);
    }
    return noContent(res);
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, markRead };
