import { Request, Response } from 'express';
import Category from '../../../models/category';
import * as Sequelize from 'sequelize';

export const list = async (request: Request, response: Response) => {
  try {
    let categories = await Category.findAll({
      where: {
        status: 'ACTIVE',
      },
    });
    if (!categories) {
      return response
        .status(400)
        .json({ success: false, error: 'Categories not Found!' });
    }
    return response.status(200).json({
      success: true,
      data: { categories },
    });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const get = async (request: Request, response: Response) => {
  try {
    const { id } = request.body;

    let category = await Category.findOne({
      where: {
        id: id,
        status: 'ACTIVE',
      },
    });

    if (!category) {
      return response
        .status(400)
        .json({ success: false, error: 'Category not found' });
    }

    return response.status(200).json({
      success: true,
      data: { category },
    });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
