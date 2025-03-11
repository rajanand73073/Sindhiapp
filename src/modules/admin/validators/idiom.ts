import Joi = require('joi');

export const add = {
  text: Joi.string().required(),
  meaning: Joi.string().required(),
  usage: Joi.string().required(),
  categoryId: Joi.string().uuid().required(),
  meaningAudioId: Joi.string().uuid().required(),
  usageAudioId: Joi.string().uuid().required(),
};

export const edit = {
  text: Joi.string(),
  meaning: Joi.string(),
  usage: Joi.string(),
  categoryId: Joi.string().uuid().required(),
  meaningAudioId: Joi.string().uuid(),
  usageAudioId: Joi.string().uuid(),
};

export const remove = {
  id: Joi.string().uuid().required(),
};

export const get = {
  id: Joi.string().uuid().required(),
};
