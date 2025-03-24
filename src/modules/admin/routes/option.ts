import { Router } from 'express';
import validateRequestInput from '../../../services/joi';
import passport = require('passport');
import * as controller from '../controllers/quiz';
import * as validator from '../validators/option';

const optionRouter = Router();

optionRouter.post(
  '/edit',
  validateRequestInput(validator.edit),
  passport.authenticate('admin', { session: false }),
  controller.editOption,
);

optionRouter.post(
  '/get',
  validateRequestInput(validator.get),
  passport.authenticate('admin', { session: false }),
  controller.getOption,
);

export default optionRouter;
