const lessonService = require('../services/lesson.service');
const { success, created, noContent } = require('../utils/response.utils');

const getAll = async (req, res, next) => {
  try {
    const data = await lessonService.getAll(req.query);
    return res.status(200).json({ success: true, ...data });
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const data = await lessonService.getById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'Lesson not found' });
    return success(res, data);
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const data = await lessonService.create(req.body);
    return created(res, data);
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const data = await lessonService.update(req.params.id, req.body);
    return success(res, data);
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    await lessonService.remove(req.params.id);
    return noContent(res);
  } catch (err) {
    next(err);
  }
};

const complete = async (req, res, next) => {
  try {
    const { childId, accuracy, timeSpent } = req.body;
    const emit = req.app.get('emitNotification');
    const data = await lessonService.complete(req.params.id, childId, req.user.id, { accuracy, timeSpent }, emit);
    return success(res, data);
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getById, create, update, remove, complete };
