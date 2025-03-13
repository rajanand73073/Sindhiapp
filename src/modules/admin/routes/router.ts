import { Router } from 'express';
import categoryRouter from './category';
import idiomRouter from './idiom';
import mediaRouter from './media';
import authRouter from './auth';

const adminRouter = Router();

adminRouter.use('/category', categoryRouter);
adminRouter.use('/idiom', idiomRouter);
adminRouter.use('/media', mediaRouter);
adminRouter.use('/login', authRouter);

export default adminRouter;
