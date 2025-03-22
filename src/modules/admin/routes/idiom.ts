import { Router } from 'express';
const idiomRouter = Router();
import validateRequestInput from '../../../services/joi';
import * as controller from '../controllers/idiom';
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

idiomRouter.post(
  '/idiom/list',
  validateRequestInput(validator.idiomList),
  passport.authenticate('admin', { session: false }),
  controller.idiomList,
);

idiomRouter.post(
  '/idiom/get',
  validateRequestInput(validator.idiomGet),
  passport.authenticate('admin', { session: false }),
  controller.idiomGet,
);

idiomRouter.post(
  '/idiom/add',
  validateRequestInput(validator.idiomAdd),
  passport.authenticate('admin', { session: false }),
  controller.idiomAdd,
);

idiomRouter.post(
  '/idiom/edit',
  validateRequestInput(validator.idiomEdit),
  passport.authenticate('admin', { session: false }),
  controller.idiomEdit,
);

idiomRouter.post(
  '/idiom/remove',
  validateRequestInput(validator.idiomRemove),
  passport.authenticate('admin', { session: false }),
  controller.idiomRemove,
);

export default idiomRouter;
