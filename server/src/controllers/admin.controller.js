const adminService = require('../services/admin.service');
const { success } = require('../utils/response.utils');

const getLogs = async (req, res, next) => {
  try {
    const data = await adminService.getLogs(req.query);
    return res.status(200).json({ success: true, ...data });
  } catch (err) {
    next(err);
  }
};

const getStats = async (req, res, next) => {
  try {
    const data = await adminService.getStats();
    return success(res, data);
  } catch (err) {
    next(err);
  }
};

const getUsers = async (req, res, next) => {
  try {
    const data = await adminService.getUsers(req.query);
    return res.status(200).json({ success: true, ...data });
  } catch (err) {
    next(err);
  }
};

module.exports = { getLogs, getStats, getUsers };
