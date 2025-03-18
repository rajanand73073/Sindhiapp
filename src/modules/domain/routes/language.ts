import { Router } from 'express';
const languageRouter = Router();
import validateRequestInput from '../../../services/joi';
import * as validator from '../validators/language';
import * as controller from '../controllers/language';
import passport = require('passport');

languageRouter.post(
  '/language/list',
  validateRequestInput(validator.languageList),
  passport.authenticate('domain', { session: false }),
  controller.languageList,
);

languageRouter.post(
  '/list',
  validateRequestInput(validator.list),
  passport.authenticate('domain', { session: false }),
  controller.list,
);

languageRouter.post(
  '/add',
  validateRequestInput(validator.add),
  passport.authenticate('domain', { session: false }),
  controller.add,
);

languageRouter.post(
  '/remove',
  validateRequestInput(validator.remove),
  passport.authenticate('domain', { session: false }),
  controller.remove,
);

export default languageRouter;
