import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import * as bcryptService from '../../../services/bcrypt';
import * as jwtService from '../../../services/jwt';
import User from '../../../models/user';

export const register = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;

    let emailExists = await User.findOne({
      where: {
        email: requestData.email,
        domainId: requestData.domainId,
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
        domainId: requestData.domainId,
      },
    });
    if (phoneExists) {
      return response.status(400).json({
        success: false,
        error: 'The phone number has already been registered',
      });
    }

    requestData.password = bcryptService.hashSync(requestData.password);

    let user = await User.create(requestData);

    const token = jwtService.encode(user.id);
    user = user.toJSON();
    delete user.password;

    return response.status(200).json({
      success: true,
      data: { token, user: user },
    });
  } catch (error) {
    console.log('Error', error);
    return response.status(500).json({ success: false, error: error.message });
  }
};

export const login = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;

    const options: any = {
      where: {
        domainId: requestData.domainId,
        status: {
          [Sequelize.Op.ne]: 'DELETED',
        },
      },
    };

    if (requestData.email) {
      options.where.email = requestData.email;
    }
    if (requestData.phone) {
      options.where.phone = requestData.phone;
    }

    let user = await User.findOne(options);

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
    await user.save();
    user = user.toJSON();
    delete user.password;

    return response.status(200).json({ success: true, data: { token, user } });
  } catch (e) {
    console.log('Error', e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const profileGet = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    return response.status(200).json({ success: true, data: user });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
