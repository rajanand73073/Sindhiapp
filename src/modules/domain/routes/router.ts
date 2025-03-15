import { Router } from 'express';
const domainRouter = Router();
import authRouter from './auth';
import mediaRouter from './media';
import adminRouter from './admin';
import languageRouter from './language';

domainRouter.use('/auth', authRouter);
domainRouter.use('/media', mediaRouter);
domainRouter.use('/admin', adminRouter);
domainRouter.use('/language', languageRouter);

export default domainRouter;
