import Joi = require('joi');

export const login = {
  email: Joi.string().required(),
  password: Joi.string().required(),
  domainId: Joi.string().uuid().required(),
};
