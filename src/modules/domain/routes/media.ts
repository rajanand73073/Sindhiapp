import { Router } from 'express';
const mediaRouter = Router();
import * as mediaController from '../controllers/media';
import passport = require('passport');
import multer from '../../../services/multer';

mediaRouter.post(
  '/add',
  multer.array('files'),
  passport.authenticate('domain', { session: false }),
  mediaController.add,
);

export default mediaRouter;
