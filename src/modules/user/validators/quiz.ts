import Joi = require('joi');

export const listByCategory = {
  category: Joi.string().required(),
};
export const listByType = {
  type: Joi.string()
    .valid('MCQ', 'Drag & Drop', 'Audio', 'Match', 'True/False', 'rearrange')
    .required(),
};

export const get = {
  id: Joi.string().uuid().required(),
};

export const validateMCQ = {
  questionId: Joi.string().uuid().required(),
  selectedOptionId: Joi.string().uuid().required(),
};
export const validateDragAndDrop = {
  questionId: Joi.string().uuid().required(),
  userAnswers: Joi.array()
    .items(
      Joi.object({
        optionId: Joi.string().uuid().required(),
        position: Joi.number().integer().required(),
      }),
    )
    .required(),
};
export const validateMatching = {
  questionId: Joi.string().uuid().required(),
  userAnswers: Joi.array()
    .items(
      Joi.object({
        selectedId: Joi.string().uuid().required(),
        answerItem: Joi.string().required(),
      }),
    )
    .required(),
};

export const rearrange = {
  questionId: Joi.string().uuid().required(),
  userAnswers: Joi.array()
    .items(
      Joi.object({
        optionId: Joi.string().uuid().required(),
        orderIndex: Joi.number().integer().required(),
      }),
    )
    .required(),
};

export const validateTrueFalse = {
  questionId: Joi.string().uuid().required(),
  selectedOptionId: Joi.string().valid('true', 'false').required(),
};

export const validateAudio = {
  questionId: Joi.string().uuid().required(),
  selectedOptionId: Joi.string().uuid().required(),
};
