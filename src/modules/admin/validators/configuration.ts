import Joi = require('joi');

export const get = {};

export const edit = {
  homeMediaId: Joi.string().allow(),
};
