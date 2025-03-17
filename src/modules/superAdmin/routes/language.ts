import { Router } from 'express';
const languageRouter = Router();
import * as controller from '../controllers/language';
import * as validator from '../validators/language';
import validateRequestInput from '../../../services/joi';
import passport = require('passport');

languageRouter.post(
  '/add',
  validateRequestInput(validator.add),
  passport.authenticate('superAdmin', { session: false }),
  controller.add,
);

languageRouter.post(
  '/list',
  passport.authenticate('superAdmin', { session: false }),
  controller.list,
);

languageRouter.post(
  '/remove',
  validateRequestInput(validator.remove),
  passport.authenticate('superAdmin', { session: false }),
  controller.remove,
);

languageRouter.post(
  '/get',
  validateRequestInput(validator.get),
  passport.authenticate('superAdmin', { session: false }),
  controller.get,
);

languageRouter.post(
  '/edit',
  validateRequestInput(validator.edit),
  passport.authenticate('superAdmin', { session: false }),
  controller.edit,
);

export default languageRouter;
