import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import Idiom from '../../../models/idiom';

export const add = async (request: Request, response: Response) => {
  try {
    const { text, meaning, usage, categoryId, meaningAudioId, usageAudioId } =
      request.body;

    let idiom = await Idiom.create({
      idiom: text,
      meaning,
      usage,
      categoryId,
      meaningAudioId,
      usageAudioId,
    });

    idiom.status = 'ACTIVE';
    await idiom.save();

    return response
      .status(200)
      .json({
        success: true,
        message: 'Idiom created successfully',
        data: idiom,
      });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const list = async (request: Request, response: Response) => {
  try {
    let idioms = await Idiom.findAll({
      where: {
        status: {
          [Sequelize.Op.ne]: 'DELETED',
        },
      },
    });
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

export const edit = async (request: Request, response: Response) => {
  try {
    const {
      text,
      meaning,
      usage,
      categoryId,
      meaningAudioId,
      usageAudioId,
      id,
    } = request.body;

    let idiom = await Idiom.findByPk(id);

    if (!idiom) {
      return response
        .status(400)
        .json({ success: false, message: 'Idiom not found' });
    }

    idiom.idiom = text;
    idiom.meaning = meaning;
    idiom.usage = usage;
    idiom.categoryId = categoryId;
    idiom.meaningAudioId = meaningAudioId;
    idiom.usageAudioId = usageAudioId;

    idiom.status = 'ACTIVE';
    await idiom.save();

    return response.status(200).json({
      success: true,
      message: 'Idiom updated successfully',
      idiom,
    });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const remove = async (request: Request, response: Response) => {
  try {
    const { id } = request.body;

    let idiom = await Idiom.findByPk(id);

    if (!idiom) {
      return response
        .status(400)
        .json({ success: false, message: 'Idiom not found' });
    }

    idiom.status = 'DELETED';
    await idiom.save();

    return response.status(200).json({
      success: true,
      message: 'Idiom deleted successfully (soft delete)',
    });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
