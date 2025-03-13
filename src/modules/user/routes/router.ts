import { Router } from 'express';
import authRouter from './auth';
import idiomRouter from './idiom';
import categoryRouter from './category';

const userRouter = Router();

userRouter.use('/auth', authRouter);
userRouter.use('/idiom', idiomRouter);
userRouter.use('/category', categoryRouter);

export default userRouter;
