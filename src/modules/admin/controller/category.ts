import { Request, Response } from 'express';
import Category from '../../../models/category';
import * as Sequelize from 'sequelize';
import CategoryLanguage from '../../../models/categoryLanguage';

export const add = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;
    const user: any = request.user;
    const domainId = user.domainId;

    const existingCategory = await Category.findOne({
      where: {
        status: {
          [Sequelize.Op.ne]: 'DELETED',
        },
        domainId,
      },
    });
    if (existingCategory) {
      return response
        .status(400)
        .json({ success: false, error: 'Category already exists' });
    }

    let category = await Category.create({ domainId });

    let categoryLanguage = await CategoryLanguage.create({
      ...requestData,
      domainId,
      categoryId: category.id,
    });

    return response.status(200).json({
      sucess: true,
      data: { category, categoryLanguage },
    });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
export const edit = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;
    const user: any = request.user;
    const domainId = user.domainId;

    let category = await Category.findOne({
      where: {
        id: requestData.id,
        domainId,
        status: { [Sequelize.Op.ne]: 'DELETED' },
      },
    });

    if (!category) {
      return response
        .status(400)
        .json({ success: false, error: 'Category not found' });
    }

    if (requestData.status) {
      await category.update({ status: requestData.status });
    }

    let categoryLanguage = await CategoryLanguage.findOne({
      where: {
        categoryId: requestData.id,
        domainId,
        languageId: requestData.languageId,
        status: { [Sequelize.Op.ne]: 'DELETED' },
      },
    });

    await categoryLanguage.update({
      name: requestData.name || categoryLanguage.name,
      description: requestData.description || categoryLanguage.description,
      status: requestData.status || categoryLanguage.status,
    });

    return response.status(200).json({
      success: true,
      data: { category, categoryLanguage },
    });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const remove = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const domainId = user.domainId;
    const { id } = request.body;

    const category = await Category.findOne({
      where: {
        id,
        domainId,
        status: { [Sequelize.Op.ne]: 'DELETED' },
      },
    });

    if (!category) {
      return response
        .status(400)
        .json({ success: false, error: 'Category not found' });
    }
    await category.update({ status: 'DELETED' });

    await CategoryLanguage.update(
      { status: 'DELETED' },
      { where: { categoryId: id, domainId } },
    );

    return response.status(200).json({ success: true, data: null });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const list = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const domainId = user.domainId;

    const categories = await Category.findAll({
      where: {
        domainId,
        status: { [Sequelize.Op.ne]: 'DELETED' },
      },
      include: [
        {
          model: CategoryLanguage,
          as: 'categoryLanguages',
          where: { status: { [Sequelize.Op.ne]: 'DELETED' } },
        },
      ],
    });
    return response.status(200).json({ success: true, data: categories });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const get = async (request: Request, response: Response) => {
  try {
    const { id } = request.body;
    const user: any = request.user;
    const domainId = user.domainId;

    const category = await Category.findOne({
      where: {
        id,
        domainId,
        status: { [Sequelize.Op.ne]: 'DELETED' },
      },
      include: [
        {
          model: CategoryLanguage,
          as: 'categoryLanguages',
          where: { status: { [Sequelize.Op.ne]: 'DELETED' } },
        },
      ],
    });

    if (!category) {
      return response
        .status(400)
        .json({ success: false, error: 'Category not found' });
    }
    return response.status(200).json({ success: true, data: category });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
