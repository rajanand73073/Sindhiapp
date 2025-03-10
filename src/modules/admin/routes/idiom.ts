import { Router } from 'express';
import validateRequestInput from '../../../services/joi';
import * as controller from '../controller/idioms';
import * as validator from '../validators/idiom';
import passport = require('passport');

const idiomRouter = Router();

idiomRouter.post(
  '/add',
  validateRequestInput(validator.create),
  passport.authenticate('admin', { session: false }),
  controller.add,
);

idiomRouter.get(
  '/list',
  passport.authenticate('admin', { session: false }),
  controller.getAll,
);

idiomRouter.get(
  '/get',
  passport.authenticate('admin', { session: false }),
  controller.getById,
);

idiomRouter.post(
  '/edit',
  validateRequestInput(validator.create),
  passport.authenticate('admin', { session: false }),
  controller.update,
);

idiomRouter.post(
  '/remove',
  validateRequestInput(validator.create),
  passport.authenticate('admin', { session: false }),
  controller.add,
);

export default idiomRouter;
