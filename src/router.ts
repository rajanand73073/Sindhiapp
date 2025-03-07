import { Router } from 'express';
const router = Router();
import superAdminRouter from './modules/superAdmin/routes/router';
import domainRouter from './modules/domain/routes/router';

router.use('/superAdmin', superAdminRouter);
router.use('/domain', domainRouter);

export default router;
