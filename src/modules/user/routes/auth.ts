import { Router } from 'express';
import * as controller from '../controllers/auth';
import * as validator from '../validators/auth';
import validateRequestInput from '../../../services/joi';
import passport = require('passport');

const authRouter = Router();

authRouter.post(
  '/register',
  validateRequestInput(validator.register),
  controller.register,
);

authRouter.post(
  '/login',
  validateRequestInput(validator.login),
  controller.login,
);

authRouter.post(
  '/profile/get',
  validateRequestInput(validator.profileGet),
  passport.authenticate('user', { session: false }),
  controller.profileGet,
);

export default authRouter;
