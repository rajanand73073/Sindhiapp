import { Router } from 'express';
const superAdminRouter = Router();
import authRouter from './auth';

superAdminRouter.use('/auth', authRouter);

export default superAdminRouter;
