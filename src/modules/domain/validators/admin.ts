import Joi = require('joi');

export const add = {
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  username: Joi.string().required(),
  password: Joi.string().required(),
};

export const edit = {
  id: Joi.string().uuid().required(),
  email: Joi.string().email().allow(null),
  password: Joi.string().allow(null),
  username: Joi.string().allow(null),
  name: Joi.string().allow(null),
};

export const get = {
  id: Joi.string().uuid().required(),
};

export const remove = {
  id: Joi.string().uuid().required(),
};
