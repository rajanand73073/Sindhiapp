import { Router } from 'express';
import authRouter from './auth';
import mediaRouter from './media';
import idiomRouter from './idiom';
import languageRouter from './language';
import proverbRouter from './proverb';
import configurationRouter from './configuration';
import questionRouter from './question';
import optionRouter from './option';

const adminRouter = Router();

adminRouter.use('/auth', authRouter);
adminRouter.use('/media', mediaRouter);
adminRouter.use('/idiom', idiomRouter);
adminRouter.use('/language', languageRouter);
adminRouter.use('/proverb', proverbRouter);
adminRouter.use('/configuration', configurationRouter);
adminRouter.use('/question', questionRouter);
adminRouter.use('/option', optionRouter);

export default adminRouter;
