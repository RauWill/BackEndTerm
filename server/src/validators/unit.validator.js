const Joi = require('joi');

const create = Joi.object({
  title: Joi.string().min(2).max(200).required(),
  description: Joi.string().max(500).allow('', null),
  order: Joi.number().integer().min(1).required(),
  isPublished: Joi.boolean().default(false),
});

const update = Joi.object({
  title: Joi.string().min(2).max(200),
  description: Joi.string().max(500).allow('', null),
  order: Joi.number().integer().min(1),
  isPublished: Joi.boolean(),
}).min(1);

module.exports = { create, update };
