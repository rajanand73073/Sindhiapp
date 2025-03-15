import Joi = require('joi');

export const add = {
  name: Joi.string().required(),
  code: Joi.string().required(),
};

export const get = {
  id: Joi.string().uuid().required(),
};

export const remove = {
  id: Joi.string().uuid().required(),
};

export const edit = {
  id: Joi.string().uuid().required(),
  name: Joi.string(),
  code: Joi.string(),
};
