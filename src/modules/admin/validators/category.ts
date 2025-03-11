import Joi = require('joi');

export const add = {
  name: Joi.string().required(),
  description: Joi.string().required(),
  domainId: Joi.string().required(),
};

export const edit = {
  id: Joi.string().uuid().required(),
  name: Joi.string().required(),
  description: Joi.string(),
  status: Joi.string().valid('ACTIVE', 'INACTIVE').required(),
};

export const remove = {
  id: Joi.string().uuid().required(),
};

export const get = {
  id: Joi.string().uuid().required(),
};
