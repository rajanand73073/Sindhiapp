import Joi = require('joi');

export const add = {
  idiom: Joi.string().required(),
  meaning: Joi.string().required(),
  usage: Joi.string().required(),
  categoryId: Joi.string().uuid().required(),
  meaningAudioId: Joi.string().uuid().required(),
  usageAudioId: Joi.string().uuid().required(),
};

export const edit = {
  id: Joi.string().uuid().required(),
  idiom: Joi.string(),
  meaning: Joi.string(),
  usage: Joi.string(),
  categoryId: Joi.string().uuid(),
  meaningAudioId: Joi.string().uuid(),
  usageAudioId: Joi.string().uuid(),
  status: Joi.string().valid('ACTIVE', 'INACTIVE'),
};

export const remove = {
  id: Joi.string().uuid().required(),
};

export const get = {
  id: Joi.string().uuid().required(),
};
