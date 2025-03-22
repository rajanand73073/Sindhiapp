import { Router } from 'express';
const proverbRouter = Router();
import validateRequestInput from '../../../services/joi';
import * as controller from '../controllers/proverb';
import * as validator from '../validators/proverb';
import passport = require('passport');

proverbRouter.post(
  '/category/list',
  validateRequestInput(validator.categoryList),
  passport.authenticate('user', { session: false }),
  controller.categoryList,
);

proverbRouter.post(
  '/category/get',
  validateRequestInput(validator.categoryGet),
  passport.authenticate('user', { session: false }),
  controller.categoryGet,
);

proverbRouter.post(
  '/proverb/list',
  validateRequestInput(validator.proverbList),
  passport.authenticate('user', { session: false }),
  controller.proverbList,
);

proverbRouter.post(
  '/proverb/get',
  validateRequestInput(validator.proverbGet),
  passport.authenticate('user', { session: false }),
  controller.proverbGet,
);

proverbRouter.post(
  '/proverb/view/add',
  validateRequestInput(validator.proverbViewAdd),
  passport.authenticate('user', { session: false }),
  controller.proverbViewAdd,
);

export default proverbRouter;
