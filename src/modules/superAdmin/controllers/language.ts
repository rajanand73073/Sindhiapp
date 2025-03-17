import * as Sequelize from 'sequelize';
import Language from '../../../models/language';
import { Request, Response } from 'express';

export const add = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;
    const existingLanguageByName = await Language.findOne({
      where: {
        name: requestData.name,
        status: { [Sequelize.Op.ne]: 'DELETED' },
      },
    });

    if (existingLanguageByName) {
      return response.status(400).json({
        success: false,
        error: 'This Language name is already registered',
      });
    }

    const existingLanguageByCode = await Language.findOne({
      where: {
        code: requestData.code,
        status: { [Sequelize.Op.ne]: 'DELETED' },
      },
    });

    if (existingLanguageByCode) {
      return response.status(400).json({
        success: false,
        error: 'This Language code is already registered',
      });
    }

    let language = await Language.create(requestData);

    return response.status(200).json({ success: true, data: language });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const list = async (request: Request, response: Response) => {
  try {
    const languages = await Language.findAll({
      where: { status: { [Sequelize.Op.ne]: 'DELETED' } },
    });
    return response.status(200).json({ success: true, data: languages });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const get = async (request: Request, response: Response) => {
  try {
    const { id } = request.body;

    const language = await Language.findOne({
      where: { id, status: { [Sequelize.Op.ne]: 'DELETED' } },
    });

    if (!language) {
      return response
        .status(400)
        .json({ success: false, error: 'Language not found' });
    }
    return response.status(200).json({ success: true, data: language });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const edit = async (request: Request, response: Response) => {
  try {
    const requestData = request.body;

    const language = await Language.findOne({
      where: {
        id: requestData.id,
        status: { [Sequelize.Op.ne]: 'DELETED' },
      },
    });

    if (!language) {
      return response
        .status(400)
        .json({ success: false, error: 'Language not found' });
    }

    if (requestData.name) {
      const existingLanguageByName = await Language.findOne({
        where: {
          name: requestData.name,
          status: { [Sequelize.Op.ne]: 'DELETED' },
          id: { [Sequelize.Op.ne]: requestData.id },
        },
      });

      if (existingLanguageByName) {
        return response.status(400).json({
          success: false,
          error: 'Language name already exists',
        });
      }
    }

    if (requestData.code) {
      const existingLanguageByCode = await Language.findOne({
        where: {
          code: requestData.code,
          status: { [Sequelize.Op.ne]: 'DELETED' },
          id: { [Sequelize.Op.ne]: requestData.id },
        },
      });

      if (existingLanguageByCode) {
        return response.status(400).json({
          success: false,
          error: 'Language code already exists',
        });
      }
    }

    await language.update(requestData);
    return response.status(200).json({ success: true, data: language });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const remove = async (request: Request, response: Response) => {
  try {
    const { id } = request.body;

    const language = await Language.findOne({
      where: { id, status: { [Sequelize.Op.ne]: 'DELETED' } },
    });

    if (!language) {
      return response
        .status(400)
        .json({ success: false, error: 'Language not found' });
    }

    await language.update({ status: 'DELETED' });

    return response.status(200).json({ success: true, data: null });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
