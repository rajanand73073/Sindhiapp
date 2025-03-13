import { Router } from 'express';
import * as controller from '../controller/auth';
import * as validator from '../validators/auth';
import validateRequestInput from '../../../services/joi';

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

export default authRouter;
