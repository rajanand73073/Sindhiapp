import { Request, Response } from 'express';
import Category from '../../../models/category';
import * as Sequelize from 'sequelize';

export const add = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;
    const user: any = request.user;
    const domainId = user.domainId;

    const existingCategory = await Category.findOne({
      where: {
        name: requestData.name,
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

    requestData.status = 'ACTIVE';
    let category = await Category.create(requestData);

    return response.status(200).json({
      sucess: true,
      data: category,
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
        status: {
          [Sequelize.Op.ne]: 'DELETED',
        },
        domainId,
      },
    });

    if (!category) {
      return response
        .status(400)
        .json({ success: false, error: 'Category not found' });
    }

    if (requestData.name) {
      const existingCategory = await Category.findOne({
        where: {
          name: requestData.name,
          status: {
            [Sequelize.Op.ne]: 'DELETED',
          },
          domainId,
          id: { [Sequelize.Op.ne]: requestData.id },
        },
      });
      if (existingCategory) {
        return response
          .status(400)
          .json({ success: false, error: 'Category already exists' });
      }
    }

    await category.update(requestData);

    return response.status(200).json({
      success: true,
      data: category,
    });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const remove = async (request: Request, response: Response) => {
  try {
    const { id } = request.body;
    const user: any = request.user;
    const domainId = user.domainId;

    let category = await Category.findOne({
      where: {
        id,
        domainId,
        status: {
          [Sequelize.Op.ne]: 'DELETED',
        },
      },
    });

    if (!category) {
      return response
        .status(400)
        .json({ success: false, error: 'Category not found' });
    }

    category.status = 'DELETED';
    await category.save();

    return response.status(200).json({
      success: true,
    });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const list = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const domainId = user.domainId;

    let categories = await Category.findAll({
      where: {
        status: {
          [Sequelize.Op.ne]: 'DELETED',
        },
        domainId,
      },
    });
    return response.status(200).json({
      success: true,
      data: categories,
    });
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

    let category = await Category.findOne({
      where: {
        id: id,
        status: {
          [Sequelize.Op.ne]: 'DELETED',
        },
        domainId,
      },
    });

    if (!category) {
      return response
        .status(400)
        .json({ success: false, error: 'Category not found' });
    }

    return response.status(200).json({
      success: true,
      data: category,
    });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
