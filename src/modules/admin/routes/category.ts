import { Router } from 'express';
import validateRequestInput from '../../../services/joi';
import * as controller from '../controller/category';
import * as validator from '../validators/category';
import passport = require('passport');

const categoryRouter = Router();

categoryRouter.post(
  '/add',
  validateRequestInput(validator.add),
  passport.authenticate('admin', { session: false }),
  controller.add,
);

categoryRouter.post(
  '/edit',
  validateRequestInput(validator.edit),
  passport.authenticate('admin', { session: false }),
  controller.edit,
);

categoryRouter.post(
  '/list',
  passport.authenticate('admin', { session: false }),
  controller.list,
);

categoryRouter.post(
  '/remove',
  validateRequestInput(validator.remove),
  passport.authenticate('admin', { session: false }),
  controller.remove,
);

categoryRouter.post(
  '/get',
  validateRequestInput(validator.get),
  passport.authenticate('admin', { session: false }),
  controller.get,
);

export default categoryRouter;
