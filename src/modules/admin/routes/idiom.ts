import { Router } from 'express';
const idiomRouter = Router();
import validateRequestInput from '../../../services/joi';
import * as controller from '../controller/idiom';
import * as validator from '../validators/idiom';
import passport = require('passport');

idiomRouter.post(
  '/category/list',
  validateRequestInput(validator.categoryList),
  passport.authenticate('admin', { session: false }),
  controller.categoryList,
);

idiomRouter.post(
  '/category/get',
  validateRequestInput(validator.categoryGet),
  passport.authenticate('admin', { session: false }),
  controller.categoryGet,
);

idiomRouter.post(
  '/category/add',
  validateRequestInput(validator.categoryAdd),
  passport.authenticate('admin', { session: false }),
  controller.categoryAdd,
);

idiomRouter.post(
  '/category/edit',
  validateRequestInput(validator.categoryEdit),
  passport.authenticate('admin', { session: false }),
  controller.categoryEdit,
);

idiomRouter.post(
  '/category/remove',
  validateRequestInput(validator.categoryRemove),
  passport.authenticate('admin', { session: false }),
  controller.categoryRemove,
);

export default idiomRouter;
