const Joi = require('joi');

const AVATARS = ['owl', 'fox', 'bear', 'rabbit', 'cat', 'dog', 'lion', 'elephant'];

const create = Joi.object({
  name: Joi.string().min(1).max(50).required(),
  age: Joi.number().integer().min(3).max(8).required(),
  avatar: Joi.string().valid(...AVATARS).default('owl'),
});

const update = Joi.object({
  name: Joi.string().min(1).max(50),
  age: Joi.number().integer().min(3).max(8),
  avatar: Joi.string().valid(...AVATARS),
}).min(1);

module.exports = { create, update };
