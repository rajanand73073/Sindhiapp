import { Router } from 'express';
const languageRouter = Router();
import validateRequestInput from '../../../services/joi';
import * as validator from '../validators/language';
import * as controller from '../controllers/language';
import passport = require('passport');

languageRouter.post(
  '/add',
  validateRequestInput(validator.add),
  passport.authenticate('domain', { session: false }),
  controller.add,
);

languageRouter.post(
  '/edit',
  validateRequestInput(validator.edit),
  passport.authenticate('domain', { session: false }),
  controller.edit,
);

languageRouter.post(
  '/get',
  validateRequestInput(validator.get),
  passport.authenticate('domain', { session: false }),
  controller.get,
);

languageRouter.post(
  '/list',
  passport.authenticate('domain', { session: false }),
  controller.list,
);

languageRouter.post(
  '/remove',
  validateRequestInput(validator.remove),
  passport.authenticate('domain', { session: false }),
  controller.remove,
);

export default languageRouter;
