import { Request, Response } from 'express';
import Category from '../../../models/category';
import * as Sequelize from 'sequelize';
export const add = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;

    const existingCategory = await Category.findOne({
      where: {
        name: requestData.name,
        status: {
          [Sequelize.Op.ne]: 'DELETED',
        },
      },
    });
    if (existingCategory) {
      return response
        .status(400)
        .json({ success: false, message: 'Category already exists' });
    }

    let category = await Category.create({ ...requestData });

    category.status = 'ACTIVE';
    await category.save();

    return response.status(200).json({
      sucess: true,
      message: 'Category created successfully',
      category,
    });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const edit = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;
    let category = await Category.findByPk(requestData.categoryId);

    if (!category) {
      return response
        .status(400)
        .json({ success: false, message: 'Category not found' });
    }

    await category.update({ ...requestData });

    return response.status(200).json({
      success: true,
      message: 'Category updated successfully',
      category,
    });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const remove = async (request: Request, response: Response) => {
  try {
    const { categoryId } = request.body;

    let category = await Category.findByPk(categoryId);

    if (!category) {
      return response
        .status(400)
        .json({ success: false, message: 'Category not found' });
    }

    category.status = 'DELETED';
    await category.save();

    return response.status(200).json({
      success: true,
      message: 'Category deleted successfully (soft delete)',
    });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const list = async (request: Request, response: Response) => {
  try {
    let categories = await Category.findAll({
      where: {
        status: {
          [Sequelize.Op.ne]: 'DELETED',
        },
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
