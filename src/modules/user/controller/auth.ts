import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import * as bcryptService from '../../../services/bcrypt';
const { Op } = Sequelize;
import * as jwtService from '../../../services/jwt';
import User from '../../../models/user';

export const register = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;
    let userExists = await User.findOne({
      where: {
        email: requestData.email,
        phone: requestData.phone,
        domainId: requestData.domainId,
      },
    });

    if (userExists) {
      return response.status(400).json({
        success: false,
        error: 'The email address or phone number has already been registered',
      });
    }

    requestData.password = bcryptService.hashSync(requestData.password);

    let user = await User.create({ ...requestData });
    await user.save();

    const token = jwtService.encode(user.id);
    user = user.toJSON();
    delete user.password;

    return response.status(200).json({
      success: true,
      message: 'Admin Successfully Registered',
      data: { user, token },
    });
  } catch (error) {
    console.log('Error', error);
    return response.status(500).json({ success: false, error: error.message });
  }
};

export const login = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;

    let user = await User.findOne({
      where: {
        [Op.or]: [
          requestData.phone ? { phone: requestData.phone } : null,
          requestData.email ? { email: requestData.email } : null,
        ].filter(Boolean),
        domainId: requestData.domainId,
        status: 'ACTIVE',
      },
    });

    if (!user) {
      return response.status(400).json({
        success: false,
        error: 'Email or Phone Number does not exist or account is inactive',
      });
    }

    if (!bcryptService.compareSync(requestData.password, user.password)) {
      return response
        .status(400)
        .json({ success: false, error: 'Incorrect password' });
    }

    const token = jwtService.encode(user.id);
    user = user.toJSON();
    delete user.password;

    return response.status(200).json({ success: true, data: { token, user } });
  } catch (e) {
    console.log('Error', e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
