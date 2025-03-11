import Joi = require('joi');

export const login = {
  email: Joi.string().required(),
  password: Joi.string().required(),
  domainId: Joi.string().uuid().required(),
};

export const add = {
  name: Joi.string().required(),
  email: Joi.string().required(),
  username: Joi.string().required(),
  password: Joi.string().required(),
};

export const edit = {
  email: Joi.string().email().allow(null),
  adminId: Joi.string().uuid().required(),
  password: Joi.string().email().allow(null),
  username: Joi.string().email().allow(null),
  name: Joi.string().email().allow(null),
};

export const get = {
  adminId: Joi.string().uuid().required(),
};
