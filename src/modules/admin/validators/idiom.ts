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
  timezone: Joi.string().allow(),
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

export const idiomList = {
  offset: Joi.number(),
  limit: Joi.number(),
};

export const idiomGet = {
  id: Joi.string().required(),
};

export const idiomAdd = {
  timezone: Joi.string().allow(),
  idiomCategoryId: Joi.string().required(),
  idiomEnglish: Joi.string().required(),
  idiomUsage: Joi.string().required(),
  idiomUsageMediaId: Joi.string().required(),
  idiomMeaning: Joi.string().required(),
  idiomMeaningMediaId: Joi.string().required(),
  idiom: Joi.string().required(),
  idiomMediaId: Joi.string().required(),
  priority: Joi.number().required(),
};

export const idiomEdit = {
  id: Joi.string().required(),
  idiomCategoryId: Joi.string().allow(),
  idiomEnglish: Joi.string().allow(),
  idiomUsage: Joi.string().allow(),
  idiomUsageMediaId: Joi.string().allow(),
  idiomMeaning: Joi.string().allow(),
  idiomMeaningMediaId: Joi.string().allow(),
  idiom: Joi.string().allow(),
  idiomMediaId: Joi.string().allow(),
  priority: Joi.number().allow(),
  status: Joi.string()
    .valid(...constants.EDIT_STATUSES)
    .allow(),
};

export const idiomRemove = {
  id: Joi.string().required(),
};
