import * as Joi from 'joi';

const validateRequestInput = (schema) => {
  return (req, res, next) => {
    try {
      const isValid = Joi.object().keys(schema).validate(req.body);
      if (isValid.hasOwnProperty('error')) {
        return res
          .status(400)
          .json({ success: false, error: isValid.error.message });
      }
      next();
    } catch (error) {
      console.error(error);
      return res.status(500).json({ success: false, error: error.message });
    }
  };
};
export default validateRequestInput;

export const validateRequestInputSocket = (schema, payload) => {
  const isValid = Joi.object().keys(schema).validate(payload);
  if (isValid.hasOwnProperty('error')) {
    throw isValid.error;
  }
};
