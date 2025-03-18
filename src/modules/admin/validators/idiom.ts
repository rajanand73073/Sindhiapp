import Joi = require('joi');
import * as constants from '../../../utils/constant';

export const categoryList = {
  offset: Joi.number(),
  limit: Joi.number(),
};

export const categoryGet = {
  id: Joi.string().required(),
};

export const categoryAdd = {
  mediaId: Joi.string().required(),
  idiomCategoryLanguages: Joi.array()
    .items(Joi.object({ languageId: Joi.string(), name: Joi.string() }))
    .min(1)
    .required(),
};

export const categoryEdit = {
  id: Joi.string().required(),
  mediaId: Joi.string().allow(),
  idiomCategoryLanguages: Joi.array()
    .items(Joi.object({ languageId: Joi.string(), name: Joi.string() }))
    .allow(),
  status: Joi.string()
    .valid(...constants.EDIT_STATUSES)
    .allow(),
};

export const categoryRemove = {
  id: Joi.string().required(),
};
