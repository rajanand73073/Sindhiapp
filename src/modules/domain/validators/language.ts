import Joi = require('joi');

export const languageList = {
  offset: Joi.number(),
  limit: Joi.number(),
};

export const list = {
  offset: Joi.number(),
  limit: Joi.number(),
};

export const add = {
  languageId: Joi.string().required(),
};

export const remove = {
  id: Joi.string().required(),
};
