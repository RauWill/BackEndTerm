const exerciseService = require('../services/exercise.service');
const { success, created, noContent } = require('../utils/response.utils');

const getByLesson = async (req, res, next) => {
  try {
    const data = await exerciseService.getByLesson(req.params.lessonId);
    return success(res, data);
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const data = await exerciseService.create(req.params.lessonId, req.body);
    return created(res, data);
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const data = await exerciseService.update(req.params.id, req.body);
    return success(res, data);
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    await exerciseService.remove(req.params.id);
    return noContent(res);
  } catch (err) {
    next(err);
  }
};

const submit = async (req, res, next) => {
  try {
    const { childId, answer, timeTaken } = req.body;
    const data = await exerciseService.submit(req.params.id, childId, req.user.id, { answer, timeTaken });
    return success(res, data);
  } catch (err) {
    next(err);
  }
};

module.exports = { getByLesson, create, update, remove, submit };
