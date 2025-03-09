import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import SuperAdmin from '../../../models/superAdmin';
import * as bcryptService from '../../../services/bcrypt';
import * as jwtService from '../../../services/jwt';

export const login = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;

    let superAdmin = await SuperAdmin.findOne({
      where: {
        email: requestData.email,
        status: {
          [Sequelize.Op.ne]: 'DELETED',
        },
      },
    });
    if (!superAdmin) {
      return response
        .status(400)
        .json({ success: false, error: 'Email does not exist' });
    }

    if (!bcryptService.compareSync(requestData.password, superAdmin.password)) {
      return response
        .status(400)
        .json({ success: false, error: 'Incorrect password' });
    }

    const token = jwtService.encode(superAdmin.id);
    superAdmin = superAdmin.toJSON();
    delete superAdmin.password;

    return response
      .status(200)
      .json({ success: true, data: { token, superAdmin } });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};



