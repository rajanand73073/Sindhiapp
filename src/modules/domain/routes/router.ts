import { Router } from 'express';
const domainRouter = Router();
import authRouter from './auth';
import mediaRouter from './media';

domainRouter.use('/auth', authRouter);
domainRouter.use('/media', mediaRouter);

export default domainRouter;
