const notificationRepo = require('../repositories/notification.repository');
const { parsePagination, buildPaginationMeta } = require('../utils/pagination.utils');

const getByUser = async (userId, query) => {
  const pagination = parsePagination(query);
  const [notifications, total, unreadCount] = await Promise.all([
    notificationRepo.findByUser(userId, pagination),
    notificationRepo.countByUser(userId),
    notificationRepo.countUnread(userId),
  ]);
  return {
    notifications,
    unreadCount,
    pagination: buildPaginationMeta(total, pagination.page, pagination.limit),
  };
};

const markRead = (id, userId) => notificationRepo.markRead(id, userId);

const markAllRead = (userId) => notificationRepo.markAllRead(userId);

module.exports = { getByUser, markRead, markAllRead };
