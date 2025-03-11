import { Router } from 'express';
import validateRequestInput from '../../../services/joi';
import * as controller from '../controller/idioms';
import * as validator from '../validators/idiom';
import passport = require('passport');

const idiomRouter = Router();

idiomRouter.post(
  '/add',
  validateRequestInput(validator.add),
  passport.authenticate('admin', { session: false }),
  controller.add,
);

idiomRouter.post(
  '/list',
  passport.authenticate('admin', { session: false }),
  controller.list,
);

idiomRouter.post(
  '/get',
  validateRequestInput(validator.get),
  passport.authenticate('admin', { session: false }),
  controller.get,
);

idiomRouter.post(
  '/edit',
  validateRequestInput(validator.edit),
  passport.authenticate('admin', { session: false }),
  controller.edit,
);

idiomRouter.post(
  '/remove',
  validateRequestInput(validator.remove),
  passport.authenticate('admin', { session: false }),
  controller.remove,
);

export default idiomRouter;
