const Joi = require('joi');

const create = Joi.object({
  type: Joi.string().valid('PHONICS', 'HANDWRITING', 'SIGHT_WORDS', 'VOCABULARY').required(),
  order: Joi.number().integer().min(1).required(),
  question: Joi.string().min(1).max(500).required(),
  answer: Joi.string().min(1).max(200).required(),
  options: Joi.array().items(Joi.string()).min(2).max(6).allow(null),
  imageUrl: Joi.string().uri().allow('', null),
  audioUrl: Joi.string().uri().allow('', null),
});

const update = Joi.object({
  type: Joi.string().valid('PHONICS', 'HANDWRITING', 'SIGHT_WORDS', 'VOCABULARY'),
  order: Joi.number().integer().min(1),
  question: Joi.string().min(1).max(500),
  answer: Joi.string().min(1).max(200),
  options: Joi.array().items(Joi.string()).min(2).max(6).allow(null),
  imageUrl: Joi.string().uri().allow('', null),
  audioUrl: Joi.string().uri().allow('', null),
}).min(1);

const submit = Joi.object({
  answer: Joi.string().required(),
  timeTaken: Joi.number().integer().min(0).required(),
});

module.exports = { create, update, submit };
