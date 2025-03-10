import { Router } from 'express';
import categoryRouter from './category';
import idiomRouter from './idiom';

const adminRouter = Router();

adminRouter.use('/category', categoryRouter);

adminRouter.use('/idiom', idiomRouter);

export default adminRouter;
