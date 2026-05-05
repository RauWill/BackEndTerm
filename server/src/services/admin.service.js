const adminRepo = require('../repositories/admin.repository');
const userRepo = require('../repositories/user.repository');
const { parsePagination, buildPaginationMeta } = require('../utils/pagination.utils');

const getLogs = async (query) => {
  const pagination = parsePagination(query);
  const [logs, total] = await Promise.all([
    adminRepo.findLogs(pagination),
    adminRepo.countLogs(),
  ]);
  return { logs, pagination: buildPaginationMeta(total, pagination.page, pagination.limit) };
};

const getStats = () => adminRepo.getPlatformStats();

const getUsers = async (query) => {
  const pagination = parsePagination(query);
  const search = query.search || '';
  const [users, total] = await Promise.all([
    userRepo.findAll({ ...pagination, search }),
    userRepo.countAll(search),
  ]);
  return { users, pagination: buildPaginationMeta(total, pagination.page, pagination.limit) };
};

module.exports = { getLogs, getStats, getUsers };
