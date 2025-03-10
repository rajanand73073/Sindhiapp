import Joi = require('joi');

export const register = {
  name: Joi.string().required(),
  email: Joi.string().required(),
  phone: Joi.string().required(),
  password: Joi.string().required(),
  domainId: Joi.string().uuid().required(),
};

export const login = {
  email: Joi.string().allow(null),
  phone: Joi.string().allow(null),
  password: Joi.string().required(),
  domainId: Joi.string().uuid().required(),
};
