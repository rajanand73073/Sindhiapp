import { Router } from 'express';
const authRouter = Router();
import validateRequestInput from '../../../services/joi';
import * as controller from '../controllers/auth';
import * as validator from '../validators/auth';

authRouter.post(
  '/login',
  validateRequestInput(validator.login),
  controller.login,
);

export default authRouter;
