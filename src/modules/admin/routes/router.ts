import { Router } from 'express';
import authRouter from './auth';
import mediaRouter from './media';
import idiomRouter from './idiom';
import languageRouter from './language';

const adminRouter = Router();

adminRouter.use('/auth', authRouter);
adminRouter.use('/media', mediaRouter);
adminRouter.use('/idiom', idiomRouter);
adminRouter.use('/language', languageRouter);

export default adminRouter;
