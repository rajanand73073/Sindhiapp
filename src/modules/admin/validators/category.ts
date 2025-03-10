import Joi = require('joi');

export const create = {
  name: Joi.string().required(),
  description: Joi.string().required(),
};

export const update = {
  name: Joi.string().required(),
  description: Joi.string(),
  categoryId: Joi.string().uuid().required(),
};

export const deleteCategory = {
  categoryId: Joi.string().uuid().required(),
};
