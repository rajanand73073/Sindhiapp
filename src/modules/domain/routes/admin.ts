import { Router } from 'express';
import * as controller from '../controllers/admin';
import * as validator from '../validators/admin';
import validateRequestInput from '../../../services/joi';
import passport = require('passport');
const adminRouter = Router();

adminRouter.post(
  '/add',
  passport.authenticate('domain', { session: false }),
  validateRequestInput(validator.register),
  controller.add,
);

adminRouter.post(
  '/list',
  passport.authenticate('domain', { session: false }),
  controller.list,
);

adminRouter.post(
  '/edit',
  passport.authenticate('domain', { session: false }),
  validateRequestInput(validator.updateAdmin),
  controller.edit,
);

adminRouter.post(
  '/get',
  passport.authenticate('domain', { session: false }),
  validateRequestInput(validator.getAdmin),
  controller.get,
);

export default adminRouter;
