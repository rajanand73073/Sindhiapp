import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import Idioms from '../../../models/Idioms';

export const add = async (request: Request, response: Response) => {
  try {
    const { text, meaning, usage, categoryId, meaningAudioId, usageAudioId } =
      request.body;

    let idiom = await Idioms.create({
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
      .json({ success: true, message: 'Idiom created successfully', idiom });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const getAll = async (request: Request, response: Response) => {
  try {
    let idioms = await Idioms.findAll();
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

export const getById = async (request: Request, response: Response) => {
  try {
    const { id } = request.body;

    let idiom = await Idioms.findByPk(id);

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

export const update = async (request: Request, response: Response) => {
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

    let idiom = await Idioms.findByPk(id);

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

export const deleteIdiom = async (request: Request, response: Response) => {
  try {
    const { id } = request.body;

    let idiom = await Idioms.findByPk(id);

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
