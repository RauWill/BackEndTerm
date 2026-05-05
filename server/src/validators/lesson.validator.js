const Joi = require('joi');

const create = Joi.object({
  title: Joi.string().min(2).max(200).required(),
  description: Joi.string().max(500).allow('', null),
  unitId: Joi.string().uuid().required(),
  order: Joi.number().integer().min(1).required(),
  xpReward: Joi.number().integer().min(1).max(100).default(10),
  isPublished: Joi.boolean().default(false),
  difficulty: Joi.string().valid('EASY', 'MEDIUM', 'HARD').default('EASY'),
});

const update = Joi.object({
  title: Joi.string().min(2).max(200),
  description: Joi.string().max(500).allow('', null),
  unitId: Joi.string().uuid(),
  order: Joi.number().integer().min(1),
  xpReward: Joi.number().integer().min(1).max(100),
  isPublished: Joi.boolean(),
  difficulty: Joi.string().valid('EASY', 'MEDIUM', 'HARD'),
}).min(1);

module.exports = { create, update };
