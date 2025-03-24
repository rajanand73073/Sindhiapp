import { Router } from 'express';
import authRouter from './auth';
import languageRouter from './language';
import idiomRouter from './idiom';
import proverbRouter from './proverb';
import homeRouter from './home';
import quizRouter from './quiz';

const userRouter = Router();

userRouter.use('/auth', authRouter);
userRouter.use('/language', languageRouter);
userRouter.use('/idiom', idiomRouter);
userRouter.use('/proverb', proverbRouter);
userRouter.use('/home', homeRouter);
userRouter.use('/quiz', quizRouter);

export default userRouter;
