import { Router } from 'express';
import authRouter from './auth';
import languageRouter from './language';
import idiomRouter from './idiom';
import proverbRouter from './proverb';

const userRouter = Router();

userRouter.use('/auth', authRouter);
userRouter.use('/language', languageRouter);
userRouter.use('/idiom', idiomRouter);
userRouter.use('/proverb', proverbRouter);

export default userRouter;
