import { Router } from 'express';
const languageRouter = Router();
import * as controller from '../controllers/language',
import * as validator from '../validators/language'
import validateRequestInput from '../../../services/joi';

languageRouter.post(
  '/add',validateRequestInput(validator.add),
  controller.add
);

languageRouter.post(
  '/list',
  controller.list
);

languageRouter.post(
  '/remove',validateRequestInput(validator.remove),
  controller.remove
);

languageRouter.post(
  '/get',validateRequestInput(validator.get),
  controller.get
);


languageRouter.post(
  '/edit',validateRequestInput(validator.edit),
  controller.edit
);




export default languageRouter ;