import Joi = require('joi');

export const add = {
  question: Joi.string().required(),
  type: Joi.string()
    .valid('MCQ', 'Drag & Drop', 'Audio', 'Match', 'True/False', 'rearrange')
    .required(),
  category: Joi.string().valid('IDIOMS', 'PROVERBS').required(),
  options: Joi.array().min(1).max(4).required(),
  audio: Joi.string(),
};

export const edit = {
  id: Joi.string().uuid().required(),
  category: Joi.string().valid('IDIOMS', 'PROVERBS'),
  question: Joi.string(),
  type: Joi.string().valid(
    'MCQ',
    'Drag & Drop',
    'Audio',
    'Match',
    'True/False',
  ),
  audio: Joi.string(),
};

export const remove = {
  id: Joi.string().uuid().required(),
};

export const get = {
  id: Joi.string().uuid().required(),
};
