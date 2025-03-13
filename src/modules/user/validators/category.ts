import Joi = require('joi');

export const get = {
  id: Joi.string().uuid().required(),
};
