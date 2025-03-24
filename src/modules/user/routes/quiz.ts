import { Router } from 'express';
import * as controller from '../controllers/quiz';
import * as validator from '../validators/quiz';
import validateRequestInput from '../../../services/joi';
import passport = require('passport');

const quizRouter = Router();

quizRouter.post(
  '/get',
  validateRequestInput(validator.get),
  passport.authenticate('user', { session: false }),
  controller.get,
);
quizRouter.post(
  '/list-by-category',
  validateRequestInput(validator.listByCategory),
  passport.authenticate('user', { session: false }),
  controller.listByCategory,
);

quizRouter.post(
  '/list-by-type',
  validateRequestInput(validator.listByType),
  passport.authenticate('user', { session: false }),
  controller.listByType,
);

quizRouter.post(
  '/validate-mcq',
  validateRequestInput(validator.validateMCQ),
  passport.authenticate('user', { session: false }),
  controller.validateMCQ,
);

quizRouter.post(
  '/validate-drag-and-drop',
  validateRequestInput(validator.validateDragAndDrop),
  passport.authenticate('user', { session: false }),
  controller.validateDragAndDrop,
);
quizRouter.post(
  '/validate-matching',
  validateRequestInput(validator.validateMatching),
  passport.authenticate('user', { session: false }),
  controller.validateMatching,
);

quizRouter.post(
  '/validate-rearrange',
  validateRequestInput(validator.rearrange),
  passport.authenticate('user', { session: false }),
  controller.validateRearrange,
);
quizRouter.post(
  '/validate-true-false',
  validateRequestInput(validator.validateTrueFalse),
  passport.authenticate('user', { session: false }),
  controller.validateTrueFalse,
);

quizRouter.post(
  '/validate-audio',
  validateRequestInput(validator.validateAudio),
  passport.authenticate('user', { session: false }),
  controller.validateAudio,
);

export default quizRouter;
