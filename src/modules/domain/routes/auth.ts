import { Router } from 'express';
const authRouter = Router();
import validateRequestInput from '../../../services/joi';
import * as controller from '../controllers/auth';
import * as validator from '../validators/auth';

authRouter.post(
  '/register',
  validateRequestInput(validator.register),
  controller.register,
);

authRouter.post(
  '/verifyOtp',
  validateRequestInput(validator.verifyOtp),
  controller.verifyOtp,
);

authRouter.post(
  '/login',
  validateRequestInput(validator.login),
  controller.login,
);

authRouter.get(
  '/:domainId',
  validateRequestInput(validator.domainParams),
  controller.domainDetail,
);
export default authRouter;
