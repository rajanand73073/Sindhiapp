import Joi = require('joi');

export const add = {
  name: Joi.string().required(),
  description: Joi.string().required(),
};

export const edit = {
  name: Joi.string().required(),
  description: Joi.string(),
  categoryId: Joi.string().uuid().required(),
};

export const remove = {
  categoryId: Joi.string().uuid().required(),
};

export const get = {
  id: Joi.string().uuid().required(),
};
