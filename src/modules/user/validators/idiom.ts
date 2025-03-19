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

export const idiomList = {
  idiomCategoryId: Joi.string().required(),
  offset: Joi.number(),
  limit: Joi.number(),
};

export const idiomGet = {
  id: Joi.string().required(),
};

export const idiomViewAdd = {
  timezone: Joi.string().allow(),
  id: Joi.string().required(),
};
