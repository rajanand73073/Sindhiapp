import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import Idiom from '../../../models/idiom';

export const add = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;
    const user: any = request.user;
    const domainId = user.domainId;

    const existingIdiom = await Idiom.findOne({
      where: {
        idiom: requestData.idiom,
        categoryId: requestData.categoryId,
        status: {
          [Sequelize.Op.ne]: 'DELETED',
        },
        domainId,
      },
    });
    if (existingIdiom) {
      return response
        .status(400)
        .json({ success: false, error: 'Idiom already exists' });
    }

    let idiom = await Idiom.create({ ...requestData, domainId });

    return response.status(200).json({
      success: true,
      data: idiom,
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

    let idioms = await Idiom.findAll({
      where: {
        status: {
          [Sequelize.Op.ne]: 'DELETED',
        },
        domainId,
      },
    });

    return response.status(200).json({
      success: true,
      data: idioms,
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

    let idiom = await Idiom.findOne({
      where: {
        id: id,
        status: {
          [Sequelize.Op.ne]: 'DELETED',
        },
        domainId,
      },
    });

    if (!idiom) {
      return response
        .status(400)
        .json({ success: false, error: 'Idiom not found' });
    }

    return response.status(200).json({
      success: true,
      data: idiom,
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

    let idiom = await Idiom.findOne({
      where: {
        id: requestData.id,
        status: {
          [Sequelize.Op.ne]: 'DELETED',
        },
        domainId,
      },
    });

    if (!idiom) {
      return response
        .status(400)
        .json({ success: false, error: 'Idiom not found' });
    }

    if (requestData.idiom) {
      const existingIdiom = await Idiom.findOne({
        where: {
          idiom: requestData.idiom,
          status: {
            [Sequelize.Op.ne]: 'DELETED',
          },
          domainId,
          id: { [Sequelize.Op.ne]: requestData.id },
        },
      });
      if (existingIdiom) {
        return response
          .status(400)
          .json({ success: false, error: 'Idiom already exists' });
      }
    }


    await idiom.update(requestData);

    return response.status(200).json({
      success: true,
      data: idiom,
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

    let idiom = await Idiom.findOne({
      where: {
        id,
        domainId,
        status: {
          [Sequelize.Op.ne]: 'DELETED',
        },
      },
    });

    if (!idiom) {
      return response
        .status(400)
        .json({ success: false, error: 'Idiom not found' });
    }

    idiom.status = 'DELETED';
    await idiom.save();

    return response.status(200).json({
      success: true,
      data: null,
    });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
