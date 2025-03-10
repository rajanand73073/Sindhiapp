import { Router } from 'express';
const domainRouter = Router();
import authRouter from './auth';
import mediaRouter from './media';
import categoryRoute from '../../admin/routes/category';
import adminAuth from '../admin/routes/router';

domainRouter.use('/auth', authRouter);
domainRouter.use('/media', mediaRouter);
domainRouter.use('/category', categoryRoute);
domainRouter.use('/admin', adminAuth);

export default domainRouter;
