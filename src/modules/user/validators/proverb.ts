import Joi = require('joi');

export const categoryList = {
  languageId: Joi.string().required(),
  offset: Joi.number(),
  limit: Joi.number(),
  search: Joi.string().allow(),
};

export const categoryGet = {
  languageId: Joi.string().required(),
  id: Joi.string().required(),
};

export const proverbList = {
  proverbCategoryId: Joi.string().required(),
  offset: Joi.number(),
  limit: Joi.number(),
};

export const proverbGet = {
  id: Joi.string().required(),
};

export const proverbViewAdd = {
  timezone: Joi.string().allow(),
  id: Joi.string().required(),
};
