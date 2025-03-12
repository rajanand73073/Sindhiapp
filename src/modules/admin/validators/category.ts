import Joi = require('joi');

export const add = {
  name: Joi.string().required(),
  description: Joi.string().required(),
};

export const edit = {
  id: Joi.string().uuid().required(),
  name: Joi.string(),
  description: Joi.string(),
  status: Joi.string().valid('ACTIVE', 'INACTIVE'),
};

export const remove = {
  id: Joi.string().uuid().required(),
};

export const get = {
  id: Joi.string().uuid().required(),
};
