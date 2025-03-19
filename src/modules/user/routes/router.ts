import { Router } from 'express';
import authRouter from './auth';
import languageRouter from './language';
import idiomRouter from './idiom';

const userRouter = Router();

userRouter.use('/auth', authRouter);
userRouter.use('/language', languageRouter);
userRouter.use('/idiom', idiomRouter);

export default userRouter;
