import { Router } from 'express';
const domainRouter = Router();
import authRouter from './auth';
import mediaRouter from './media';
import categoryRoute from './category';



domainRouter.use('/auth', authRouter);
domainRouter.use('/media', mediaRouter);
domainRouter.use("/category",categoryRoute)



export default domainRouter;
