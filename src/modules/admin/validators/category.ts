import Joi = require('joi');

export const add = {
  name: Joi.string().required(),
  description: Joi.string().required(),
  languageId: Joi.string().uuid().required(),
};

export const edit = {
  id: Joi.string().uuid().required(),
  status: Joi.string().valid('ACTIVE', 'INACTIVE'),
  name: Joi.string(),
  description: Joi.string(),
  languageId: Joi.string().uuid().required(),
};

export const remove = {
  id: Joi.string().uuid().required(),
};

export const get = {
  id: Joi.string().uuid().required(),
};
