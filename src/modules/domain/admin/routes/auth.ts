import { Router } from 'express';
import * as controller from '../controller/auth';
import * as validator from '../validators/auth';
import validateRequestInput from '../../../../services/joi';
import passport = require('passport');
const authRouter = Router();

authRouter.post(
  '/register',
  passport.authenticate('domain', { session: false }),
  validateRequestInput(validator.register),
  controller.register,
);
authRouter.post(
  '/login',
  validateRequestInput(validator.login),
  controller.login,
);

authRouter.get(
  '/list',
  passport.authenticate('domain', { session: false }),
  controller.admins,
);

authRouter.post(
  '/edit',
  passport.authenticate('domain', { session: false }),
  validateRequestInput(validator.updateAdmin),
  controller.update,
);

authRouter.post(
  '/get',
  passport.authenticate('domain', { session: false }),
  validateRequestInput(validator.getAdmin),
  controller.getAdminById,
);

export default authRouter;
