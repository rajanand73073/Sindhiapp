import { Router } from 'express';
const superAdminRouter = Router();
import authRouter from './auth';
import languageRouter from './language';

superAdminRouter.use('/auth', authRouter);
superAdminRouter.use('/language', languageRouter);

export default superAdminRouter;
