import { Router } from 'express';
const proverbRouter = Router();
import validateRequestInput from '../../../services/joi';
import * as controller from '../controllers/proverb';
import * as validator from '../validators/proverb';
import passport = require('passport');

proverbRouter.post(
  '/category/list',
  validateRequestInput(validator.categoryList),
  passport.authenticate('admin', { session: false }),
  controller.categoryList,
);

proverbRouter.post(
  '/category/get',
  validateRequestInput(validator.categoryGet),
  passport.authenticate('admin', { session: false }),
  controller.categoryGet,
);

proverbRouter.post(
  '/category/add',
  validateRequestInput(validator.categoryAdd),
  passport.authenticate('admin', { session: false }),
  controller.categoryAdd,
);

proverbRouter.post(
  '/category/edit',
  validateRequestInput(validator.categoryEdit),
  passport.authenticate('admin', { session: false }),
  controller.categoryEdit,
);

proverbRouter.post(
  '/category/remove',
  validateRequestInput(validator.categoryRemove),
  passport.authenticate('admin', { session: false }),
  controller.categoryRemove,
);

proverbRouter.post(
  '/proverb/list',
  validateRequestInput(validator.proverbList),
  passport.authenticate('admin', { session: false }),
  controller.proverbList,
);

proverbRouter.post(
  '/proverb/get',
  validateRequestInput(validator.proverbGet),
  passport.authenticate('admin', { session: false }),
  controller.proverbGet,
);

proverbRouter.post(
  '/proverb/add',
  validateRequestInput(validator.proverbAdd),
  passport.authenticate('admin', { session: false }),
  controller.proverbAdd,
);

proverbRouter.post(
  '/proverb/edit',
  validateRequestInput(validator.proverbEdit),
  passport.authenticate('admin', { session: false }),
  controller.proverbEdit,
);

proverbRouter.post(
  '/proverb/remove',
  validateRequestInput(validator.proverbRemove),
  passport.authenticate('admin', { session: false }),
  controller.proverbRemove,
);

export default proverbRouter;
