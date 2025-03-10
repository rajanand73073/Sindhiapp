import Joi = require('joi');

export const register = {
  domainName: Joi.string().required(),
  organisationName: Joi.string().required(),
  contactPerson: Joi.string().required(),
  designation: Joi.string().required(),
  email: Joi.string().required(),
  phone: Joi.string().required(),
  password: Joi.string().required(),
  logoId: Joi.string().allow(null),
};

export const verifyOtp = {
  email: Joi.string().required(),
  otp: Joi.string().required(),
};

export const login = {
  email: Joi.string().required(),
  password: Joi.string().required(),
};

export const domainParams = {
  domainId: Joi.string().uuid().required(),
};
