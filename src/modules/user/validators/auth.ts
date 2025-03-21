import Joi = require('joi');

export const register = {
  timezone: Joi.string().allow(),
  domainId: Joi.string().required(),
  name: Joi.string().required(),
  phone: Joi.string().required(),
  email: Joi.string().required(),
  password: Joi.string().required(),
};

export const login = {
  domainId: Joi.string().required(),
  email: Joi.string().email(),
  phone: Joi.string().when('email', {
    is: Joi.exist(),
    then: Joi.forbidden(),
    otherwise: Joi.required(),
  }),
  password: Joi.string().required(),
};

export const profileGet = {};
