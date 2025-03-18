import Joi = require('joi');

export const list = {
  offset: Joi.number(),
  limit: Joi.number(),
};
