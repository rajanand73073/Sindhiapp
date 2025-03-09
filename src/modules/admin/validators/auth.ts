import Joi = require('joi');

export const login = {
  email: Joi.string().required(),
  password: Joi.string().required(),
};

export const register = {
  name: Joi.string().required(),
  email: Joi.string().required(),
  username: Joi.string().required(),
  password: Joi.string().required(),
};
