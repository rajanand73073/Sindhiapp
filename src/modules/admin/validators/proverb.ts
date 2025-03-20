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
  proverbCategoryLanguages: Joi.array()
    .items(Joi.object({ languageId: Joi.string(), name: Joi.string() }))
    .min(1)
    .required(),
};

export const categoryEdit = {
  id: Joi.string().required(),
  mediaId: Joi.string().allow(),
  proverbCategoryLanguages: Joi.array()
    .items(Joi.object({ languageId: Joi.string(), name: Joi.string() }))
    .allow(),
  status: Joi.string()
    .valid(...constants.EDIT_STATUSES)
    .allow(),
};

export const categoryRemove = {
  id: Joi.string().required(),
};

export const proverbList = {
  offset: Joi.number(),
  limit: Joi.number(),
};

export const proverbGet = {
  id: Joi.string().required(),
};

export const proverbAdd = {
  timezone: Joi.string().allow(),
  proverbCategoryId: Joi.string().required(),
  proverbEnglish: Joi.string().required(),
  proverbUsage: Joi.string().required(),
  proverbUsageMediaId: Joi.string().required(),
  proverbMeaning: Joi.string().required(),
  proverbMeaningMediaId: Joi.string().required(),
  proverb: Joi.string().required(),
  proverbMediaId: Joi.string().required(),
  priority: Joi.number().required(),
};

export const proverbEdit = {
  id: Joi.string().required(),
  proverbCategoryId: Joi.string().allow(),
  proverbEnglish: Joi.string().allow(),
  proverbUsage: Joi.string().allow(),
  proverbUsageMediaId: Joi.string().allow(),
  proverbMeaning: Joi.string().allow(),
  proverbMeaningMediaId: Joi.string().allow(),
  proverb: Joi.string().allow(),
  proverbMediaId: Joi.string().allow(),
  priority: Joi.number().allow(),
  status: Joi.string()
    .valid(...constants.EDIT_STATUSES)
    .allow(),
};

export const proverbRemove = {
  id: Joi.string().required(),
};
