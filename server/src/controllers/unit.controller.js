const unitService = require('../services/unit.service');
const { success, created, noContent, paginated } = require('../utils/response.utils');

const getAll = async (req, res, next) => {
  try {
    const isAdmin = req.user?.role === 'ADMIN';
    const data = await unitService.getAll(req.query, isAdmin);
    return res.status(200).json({ success: true, ...data });
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const isAdmin = req.user?.role === 'ADMIN';
    const data = await unitService.getById(req.params.id, isAdmin);
    return success(res, data);
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const data = await unitService.create(req.body);
    return created(res, data);
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const data = await unitService.update(req.params.id, req.body);
    return success(res, data);
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    await unitService.remove(req.params.id);
    return noContent(res);
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getById, create, update, remove };
