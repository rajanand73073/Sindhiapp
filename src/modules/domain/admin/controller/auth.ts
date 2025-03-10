import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import Admin from '../../../../models/admin';
const { Op } = Sequelize;
import * as bcryptService from '../../../../services/bcrypt';
import * as jwtService from '../../../../services/jwt';

export const register = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;
    const domainId = (request.user as any).id;

    if (!domainId) {
      return response
        .status(400)
        .json({ success: false, error: 'Unauthorized: No Domain ID' });
    }

    let adminExists = await Admin.findOne({
      where: {
        email: requestData.email,
        domainId,
      },
    });

    if (adminExists) {
      return response.status(400).json({
        success: false,
        error: 'The email address has already been registered with this Domain',
      });
    }

    requestData.password = bcryptService.hashSync(requestData.password);

    let admin = await Admin.create({ ...requestData, domainId });
    admin.status = 'ACTIVE';
    await admin.save();

    const token = jwtService.encode(admin.id);
    admin = admin.toJSON();
    delete admin.password;

    return response.status(200).json({
      success: true,
      message: 'Admin Successfully Registered',
      data: { admin, token },
    });
  } catch (e) {
    console.error('Error:', e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const login = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;

    if (!requestData.domainId) {
      return response
        .status(400)
        .json({ success: false, error: 'Unauthorized: No Domain ID' });
    }

    let admin = await Admin.findOne({
      where: {
        email: requestData.email,
        domainId: requestData.domainId,
      },
    });
    if (!admin) {
      return response
        .status(400)
        .json({ success: false, error: 'Email or Domain does not exist' });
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

export const admins = async (request: Request, response: Response) => {
  try {
    const domainId = (request.user as any).id;

    if (!domainId) {
      return response
        .status(400)
        .json({ success: false, error: 'Unauthorized: No Domain ID' });
    }
    const admins = await Admin.findAll({
      where: { domainId, status: { [Op.not]: 'DELETED' } },
      attributes: { exclude: ['password'] },
    });

    return response.status(200).json({ success: true, data: admins });
  } catch (e) {
    console.error('Error:', e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const getAdminById = async (req: Request, res: Response) => {
  try {
    const { adminId } = req.body;
    const domainId = (req.user as any).id;

    let admin = await Admin.findOne({
      where: { id: adminId, domainId },
      attributes: { exclude: ['password'] },
    });

    if (!admin) {
      return res.status(400).json({ success: false, error: 'Admin not found' });
    }

    return res.status(200).json({ success: true, data: admin });
  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const update = async (request: Request, response: Response) => {
  try {
    const domainId = (request.user as any).id;
    const updateData = request.body;

    if (!domainId) {
      return response
        .status(400)
        .json({ success: false, error: 'Unauthorized: No Domain ID' });
    }

    let admin = await Admin.findOne({
      where: { id: updateData.adminId, domainId },
    });

    if (!admin) {
      return response
        .status(400)
        .json({ success: false, error: 'Admin not found' });
    }

    await admin.update({ ...updateData });

    return response.status(200).json({
      success: true,
      message: 'Admin updated successfully',
      data: admin,
    });
  } catch (e) {
    console.error('Error:', e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const deleteAdmin = async (request: Request, response: Response) => {
  try {
    const { adminId } = request.body;
    const domainId = (request.user as any).id;

    if (!domainId) {
      return response
        .status(400)
        .json({ success: false, error: 'Unauthorized: No Domain ID' });
    }

    let admin = await Admin.findOne({ where: { id: adminId, domainId } });

    if (!admin) {
      return response
        .status(404)
        .json({ success: false, error: 'Admin not found' });
    }

    await admin.update({ status: 'DELETED' });

    return response
      .status(200)
      .json({ success: true, message: 'Admin marked as deleted' });
  } catch (e) {
    console.error('Error:', e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
