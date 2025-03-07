import config from '../config/config';
import SuperAdmin from '../models/superAdmin';
import * as bcryptService from '../services/bcrypt';

const addSuperAdmin = async () => {
  try {
    const superAdmin = await SuperAdmin.findOne({
      where: { email: config.SUPER_ADMIN_EMAIL },
    });
    if (!superAdmin) {
      await SuperAdmin.create({
        name: config.SUPER_ADMIN_NAME,
        email: config.SUPER_ADMIN_EMAIL,
        password: bcryptService.hashSync(config.SUPER_ADMIN_PASSWORD),
        username: config.SUPER_ADMIN_USERNAME,
      });
    }
  } catch (e) {
    console.log(e);
    throw e;
  }
};
export default addSuperAdmin;
