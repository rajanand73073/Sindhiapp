import { Router } from 'express';
const homeRouter = Router();
import validateRequestInput from '../../../services/joi';
import * as controller from '../controllers/home';
import * as validator from '../validators/home';
import passport = require('passport');

homeRouter.post(
  '/get',
  validateRequestInput(validator.get),
  passport.authenticate('user', { session: false }),
  controller.get,
);

export default homeRouter;
