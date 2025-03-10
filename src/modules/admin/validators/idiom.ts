import Joi = require('joi');

export const create = {
  text: Joi.string().required(),
  meaning: Joi.string().required(),
  usage: Joi.string().required(),
  categoryId: Joi.string().uuid().required(),
  meaningAudioId: Joi.string().uuid().required(),
  usageAudioId: Joi.string().uuid().required(),
};
