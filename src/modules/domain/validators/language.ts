import Joi = require('joi');

export const add = {
  languageId: Joi.string().required(),
};

export const edit = {
  id: Joi.string().uuid().required(),
  languageId: Joi.string().required(),
};

export const remove = {
  id: Joi.string().uuid().required(),
};

export const get = {
  id: Joi.string().uuid().required(),
};
