import { Router } from 'express';
import * as controller from '../controllers/admin';
import * as validator from '../validators/admin';
import validateRequestInput from '../../../services/joi';
import passport = require('passport');
const adminRouter = Router();

adminRouter.post(
  '/add',
  passport.authenticate('domain', { session: false }),
  validateRequestInput(validator.add),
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
  validateRequestInput(validator.edit),
  controller.edit,
);

adminRouter.post(
  '/get',
  passport.authenticate('domain', { session: false }),
  validateRequestInput(validator.get),
  controller.get,
);

adminRouter.post(
  '/remove',
  passport.authenticate('domain', { session: false }),
  validateRequestInput(validator.remove),
  controller.remove,
);

export default adminRouter;
