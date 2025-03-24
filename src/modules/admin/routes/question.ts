import { Router } from 'express';
import validateRequestInput from '../../../services/joi';
import passport = require('passport');
import * as controller from '../controllers/quiz';
import * as validator from '../validators/question';

const questionRouter = Router();

questionRouter.post(
  '/add',
  validateRequestInput(validator.add),
  passport.authenticate('admin', { session: false }),
  controller.addQuestion,
);

questionRouter.post(
  '/edit',
  validateRequestInput(validator.edit),
  passport.authenticate('admin', { session: false }),
  controller.editQuestion,
);

questionRouter.post(
  '/list',
  passport.authenticate('admin', { session: false }),
  controller.listQuestion,
);

questionRouter.post(
  '/get',
  validateRequestInput(validator.get),
  passport.authenticate('admin', { session: false }),
  controller.getQuestion,
);

questionRouter.post(
  '/remove',
  validateRequestInput(validator.remove),
  passport.authenticate('admin', { session: false }),
  controller.removeQuestion,
);

export default questionRouter;
