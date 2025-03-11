import Joi = require('joi');

export const register = {
  name: Joi.string().required(),
  email: Joi.string().required(),
  phone: Joi.string().required(),
  password: Joi.string().required(),
  domainId: Joi.string().uuid().required(),
};

export const login = {
  email: Joi.string().email(),
  phone: Joi.string()
    .pattern(/^[0-9]{10}$/)
    .when('email', {
      is: Joi.exist(),
      then: Joi.optional(),
      otherwise: Joi.required(),
    }),
  password: Joi.string().required(),
  domainId: Joi.string().uuid().required(),
};
