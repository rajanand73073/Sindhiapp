import { Router } from 'express';
import validateRequestInput from '../../../services/joi';
import * as controller from '../controller/category';
import * as validator from '../validators/category';
import passport = require('passport');

const categoryRouter = Router();

categoryRouter.post(
  '/add',
  validateRequestInput(validator.create),
  passport.authenticate('admin', { session: false }),
  controller.add,
);

categoryRouter.post(
  '/edit',
  validateRequestInput(validator.update),
  passport.authenticate('admin', { session: false }),
  controller.update,
);

categoryRouter.get(
  '/list',
  passport.authenticate('admin', { session: false }),
  controller.getAllCategories,
);

categoryRouter.post(
  '/remove',
  validateRequestInput(validator.deleteCategory),
  passport.authenticate('admin', { session: false }),
  controller.deleteCategory,
);

categoryRouter.get(
  '/get',
  passport.authenticate('admin', { session: false }),
  controller.getCategoryById,
);

export default categoryRouter;
