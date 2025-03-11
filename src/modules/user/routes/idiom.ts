import { Router } from 'express';
import validateRequestInput from '../../../services/joi';
import * as controller from '../controller/idiom';
import * as validator from '../validators/idiom';
import passport = require('passport');

const idiomRouter = Router();

idiomRouter.post(
  '/list',
  passport.authenticate('admin', { session: false }),
  controller.list,
);

idiomRouter.post(
  '/get',
  validateRequestInput(validator.get),
  passport.authenticate('user', { session: false }),
  controller.get,
);

export default idiomRouter;
