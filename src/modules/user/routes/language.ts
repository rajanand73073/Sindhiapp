import { Router } from 'express';
const languageRouter = Router();
import validateRequestInput from '../../../services/joi';
import * as controller from '../controller/language';
import * as validator from '../validators/language';
import passport = require('passport');

languageRouter.post(
  '/list',
  validateRequestInput(validator.list),
  passport.authenticate('user', { session: false }),
  controller.list,
);

export default languageRouter;
