import Joi = require('joi');




export const register = {
  name: Joi.string().required(),
  email: Joi.string().required(),
  phone: Joi.string().required(),
  password: Joi.string().required(),
  reenteredpassword: Joi.string().required(),
};


export const login = {
  email: Joi.string().required(),
  password: Joi.string().required(),
  phone: Joi.string().required(),

};
