import { Router } from 'express';
const idiomRouter = Router();
import validateRequestInput from '../../../services/joi';
import * as controller from '../controllers/idiom';
import * as validator from '../validators/idiom';
import passport = require('passport');

idiomRouter.post(
  '/category/list',
  validateRequestInput(validator.categoryList),
  passport.authenticate('user', { session: false }),
  controller.categoryList,
);

idiomRouter.post(
  '/category/get',
  validateRequestInput(validator.categoryGet),
  passport.authenticate('user', { session: false }),
  controller.categoryGet,
);

idiomRouter.post(
  '/idiom/list',
  validateRequestInput(validator.idiomList),
  passport.authenticate('user', { session: false }),
  controller.idiomList,
);

idiomRouter.post(
  '/idiom/get',
  validateRequestInput(validator.idiomGet),
  passport.authenticate('user', { session: false }),
  controller.idiomGet,
);

idiomRouter.post(
  '/idiom/view/add',
  validateRequestInput(validator.idiomViewAdd),
  passport.authenticate('user', { session: false }),
  controller.idiomViewAdd,
);

export default idiomRouter;
