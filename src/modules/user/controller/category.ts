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
    return response.status(200).json({
      success: true,
      message: 'Categories retrieved successfully',
      categories,
    });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const get = async (request: Request, response: Response) => {
  try {
    const { id } = request.body;

    let category = await Category.findByPk(id);

    if (!category) {
      return response
        .status(400)
        .json({ success: false, message: 'Category not found' });
    }

    return response.status(200).json({
      success: true,
      message: 'Category retrieved successfully',
      category,
    });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
