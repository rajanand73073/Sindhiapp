import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import Admin from '../../../models/admin';
const { Op } = Sequelize;
import * as bcryptService from '../../../services/bcrypt';
import * as jwtService from '../../../services/jwt';

export const login = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;

    let admin = await Admin.findOne({
      where: {
        email: requestData.email,
        domainId: requestData.domainId,
        status: {
          [Sequelize.Op.ne]: 'DELETED',
        },
      },
    });
    if (!admin) {
      return response
        .status(400)
        .json({ success: false, error: 'Email does not exist' });
    }

    if (!bcryptService.compareSync(requestData.password, admin.password)) {
      return response
        .status(400)
        .json({ success: false, error: 'Incorrect password' });
    }

    const token = jwtService.encode(admin.id);
    admin = admin.toJSON();
    delete admin.password;

    return response.status(200).json({ success: true, data: { token, admin } });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
