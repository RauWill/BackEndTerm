const unitRepo = require('../repositories/unit.repository');
const { parsePagination, buildPaginationMeta } = require('../utils/pagination.utils');

const getAll = async (query, isAdmin = false) => {
  const pagination = parsePagination(query);
  const isPublished = isAdmin ? undefined : true;
  const [units, total] = await Promise.all([
    unitRepo.findAll({ ...pagination, isPublished }),
    unitRepo.count(isPublished),
  ]);
  return { units, pagination: buildPaginationMeta(total, pagination.page, pagination.limit) };
};

const getById = async (id, isAdmin = false) => {
  const unit = isAdmin ? await unitRepo.findByIdAdmin(id) : await unitRepo.findById(id);
  if (!unit) {
    const err = new Error('Unit not found');
    err.statusCode = 404;
    throw err;
  }
  return unit;
};

const create = (data) => unitRepo.create(data);

const update = async (id, data) => {
  const unit = await unitRepo.findById(id);
  if (!unit) {
    const err = new Error('Unit not found');
    err.statusCode = 404;
    throw err;
  }
  return unitRepo.update(id, data);
};

const remove = async (id) => {
  const unit = await unitRepo.findById(id);
  if (!unit) {
    const err = new Error('Unit not found');
    err.statusCode = 404;
    throw err;
  }
  return unitRepo.remove(id);
};

module.exports = { getAll, getById, create, update, remove };
