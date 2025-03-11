import { Router } from 'express';
import validateRequestInput from '../../../services/joi';
import * as controller from '../controller/category';
import * as validator from '../validators/category';
import passport = require('passport');

const categoryRouter = Router();

categoryRouter.post(
  '/get',
  validateRequestInput(validator.get),
  passport.authenticate('user', { session: false }),
  controller.get,
);

categoryRouter.post(
  '/list',
  passport.authenticate('user', { session: false }),
  controller.list,
);

export default categoryRouter;
