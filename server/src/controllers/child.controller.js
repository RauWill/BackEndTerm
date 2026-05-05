const childService = require('../services/child.service');
const { success, created, noContent, paginated } = require('../utils/response.utils');
const { parsePagination } = require('../utils/pagination.utils');

const create = async (req, res, next) => {
  try {
    const data = await childService.create(req.user.id, req.body);
    return created(res, data);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const data = await childService.getById(req.params.id, req.user.id);
    return success(res, data);
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const data = await childService.update(req.params.id, req.user.id, req.body);
    return success(res, data);
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    await childService.remove(req.params.id, req.user.id);
    return noContent(res);
  } catch (err) {
    next(err);
  }
};

const getProgress = async (req, res, next) => {
  try {
    const pagination = parsePagination(req.query);
    const data = await childService.getProgress(req.params.id, req.user.id, pagination);
    return success(res, data);
  } catch (err) {
    next(err);
  }
};

const getBadges = async (req, res, next) => {
  try {
    const data = await childService.getBadges(req.params.id, req.user.id);
    return success(res, data);
  } catch (err) {
    next(err);
  }
};

module.exports = { create, getById, update, remove, getProgress, getBadges };
