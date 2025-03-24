import Joi = require('joi');

export const edit = {
  id: Joi.string().uuid().required(),
  questionId: Joi.string().uuid().required(),
  optionText: Joi.string(),
  isCorrect: Joi.boolean(),
  questionItem: Joi.string(),
  answerItem: Joi.string(),
  correctPosition: Joi.number(),
  orderIndex: Joi.number(),
};

export const get = {
  id: Joi.string().uuid().required(),
};
