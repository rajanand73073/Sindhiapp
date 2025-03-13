import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import Admin from '../../../models/admin';
import * as bcryptService from '../../../services/bcrypt';
import * as jwtService from '../../../services/jwt';

export const add = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;
    const user: any = request.user;
    const domainId = user.id;

    let adminExists = await Admin.findOne({
      where: {
        email: requestData.email,
        domainId,
        status: { [Sequelize.Op.ne]: 'DELETED' },
      },
    });

    if (adminExists) {
      return response.status(400).json({
        success: false,
        error: 'The email address has already been registered.',
      });
    }

    requestData.password = bcryptService.hashSync(requestData.password);

    let admin = await Admin.create({ ...requestData, domainId });

    const token = jwtService.encode(admin.id);
    admin = admin.toJSON();
    delete admin.password;

    return response.status(200).json({
      success: true,
      data: { admin, token },
    });
  } catch (e) {
    console.error('Error:', e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const list = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const domainId = user.id;

    const admins = await Admin.findAll({
      where: { domainId, status: { [Sequelize.Op.ne]: 'DELETED' } },
      attributes: { exclude: ['password'] },
    });

    return response.status(200).json({ success: true, data: admins });
  } catch (e) {
    console.error('Error:', e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const get = async (request: Request, response: Response) => {
  try {
    const { id } = request.body;
    const user: any = request.user;
    const domainId = user.id;

    let admin = await Admin.findOne({
      where: {
        id: id,
        domainId,
        status: { [Sequelize.Op.ne]: 'DELETED' },
      },
      attributes: { exclude: ['password'] },
    });

    if (!admin) {
      return response
        .status(400)
        .json({ success: false, error: 'Admin not found' });
    }

    return response.status(200).json({ success: true, data: admin });
  } catch (error) {
    console.error('Error:', error);
    return response.status(500).json({ success: false, error: error.message });
  }
};

export const edit = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const domainId = user.id;
    const requestData = request.body;



    if (requestData.email) {
      let emailExists = await Admin.findOne({
        where: {
          email: requestData.email,
          domainId,
          status: { [Sequelize.Op.ne]: 'DELETED' },
          id: { [Sequelize.Op.ne]: requestData.id }
        }
      });
  
      if (emailExists) {
        return response.status(400).json({
          success: false,
          error: 'The email has already been registered',
        });
      }
    }
   

    let admin = await Admin.findOne({
      where: {
        id: requestData.id,
        domainId,
        status: { [Sequelize.Op.not]: 'DELETED' },
      },
    });

    if (!admin) {
      return response
        .status(400)
        .json({ success: false, error: 'Admin not found' });
    }

    if (requestData.password) {
      requestData.password = bcryptService.hashSync(requestData.password);
    }

    await admin.update(requestData);
    delete admin.password;

    return response.status(200).json({
      success: true,
      data: admin,
    });
  } catch (e) {
    console.error('Error:', e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const remove = async (request: Request, response: Response) => {
  try {
    const { id } = request.body;
    const user: any = request.user;
    const domainId = user.id;

    let admin = await Admin.findOne({
      where: {
        id: id,
        domainId,
        status: { [Sequelize.Op.ne]: 'DELETED' },
      },
    });

    if (!admin) {
      return response
        .status(400)
        .json({ success: false, error: 'Admin not found' });
    }

    await admin.update({ status: 'DELETED' });

    return response.status(200).json({ success: true, data: null });
  } catch (e) {
    console.error('Error:', e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
