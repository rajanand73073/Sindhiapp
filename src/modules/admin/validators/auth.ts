import Joi = require('joi');

export const login = {
  email: Joi.string().email().required(),
  password: Joi.string().required(),
  domainId: Joi.string().uuid().required(),
};
