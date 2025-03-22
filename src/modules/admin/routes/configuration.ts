import { Router } from 'express';
const configurationRouter = Router();
import validateRequestInput from '../../../services/joi';
import * as controller from '../controllers/configuration';
import * as validator from '../validators/configuration';
import passport = require('passport');

configurationRouter.post(
  '/get',
  validateRequestInput(validator.get),
  passport.authenticate('admin', { session: false }),
  controller.get,
);

configurationRouter.post(
  '/edit',
  validateRequestInput(validator.edit),
  passport.authenticate('admin', { session: false }),
  controller.edit,
);

export default configurationRouter;
