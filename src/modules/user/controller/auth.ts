import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import * as bcryptService from '../../../services/bcrypt';
const { Op } = Sequelize;
import * as jwtService from '../../../services/jwt';
import User from '../../../models/user';

export const register = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;

    let emailExists = await User.findOne({
      where: {
        email: requestData.email,
        domainId: { [Sequelize.Op.ne]: requestData.domainId },
      },
    });

    if (emailExists) {
      return response.status(400).json({
        success: false,
        error: 'The email has already been registered',
      });
    }

    let phoneExists = await User.findOne({
      where: {
        phone: requestData.phone,
        domainId: { [Sequelize.Op.ne]: requestData.domainId },
      },
    });
    if (phoneExists) {
      return response.status(400).json({
        success: false,
        error: 'The phone number has already been registered',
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

    if (!requestData.email && !requestData.phone) {
      return response
        .status(400)
        .json({ success: false, error: 'Email or phone number is required' });
    }

    let user = await User.findOne({
      where: {
        [Sequelize.Op.or]: [
          { email: requestData.email },
          { phone: requestData.phone },
        ],
        domainId: requestData.domainId,
        status: {
          [Sequelize.Op.ne]: 'DELETED',
        },
      },
    });

    if (!user) {
      return response.status(400).json({
        success: false,
        error: 'User does not exist.',
      });
    }

    if (!bcryptService.compareSync(requestData.password, user.password)) {
      return response
        .status(400)
        .json({ success: false, error: 'Incorrect password' });
    }

    const token = jwtService.encode(user.id);
    user.status = 'ACTIVE'; //after login user changes from status inactive to active
    await user.save();
    user = user.toJSON();
    delete user.password;

    return response.status(200).json({ success: true, data: { token, user } });
  } catch (e) {
    console.log('Error', e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
