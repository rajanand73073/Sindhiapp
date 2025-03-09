import { Router } from 'express';
const router = Router();
import superAdminRouter from './modules/superAdmin/routes/router';
import domainRouter from './modules/domain/routes/router';
import adminRouter from './modules/admin/routes/routes';
import userRouter from './modules/user/routes/router';


router.use('/superAdmin', superAdminRouter);
router.use('/domain', domainRouter);
router.use('/admin',adminRouter);
router.use('/user',userRouter);



export default router;
