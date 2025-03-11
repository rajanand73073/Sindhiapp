import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import Idiom from '../../../models/idiom';

export const list = async (request: Request, response: Response) => {
  try {
    let idioms = await Idiom.findAll({
      where: {
        status: 'ACTIVE',
      },
    });
    if (!idioms) {
      return response.status(400).json({
        success: false,
        message: 'Idioms not Found',
      });
    }
    return response.status(200).json({
      success: true,
      message: 'Idioms retrieved successfully',
      idioms,
    });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const get = async (request: Request, response: Response) => {
  try {
    const { id } = request.body;

    let idiom = await Idiom.findByPk(id);

    if (!idiom) {
      return response
        .status(400)
        .json({ success: false, message: 'Idiom not found' });
    }

    return response.status(200).json({
      success: true,
      message: 'Idiom retrieved successfully',
      idiom,
    });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
