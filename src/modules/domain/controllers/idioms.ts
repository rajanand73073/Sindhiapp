import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import Idioms from '../../../models/Idioms';

export const createIdiom = async (request: Request, response: Response) => {
  try {
    const { text, meaning, usage, CategoryId, meaningAudioId, usageAudioId } = request.body;

    const idiom = await Idioms.create({
      idiom:text,
      meaning,
      usage,
      CategoryId,
      meaningAudioId,
      usageAudioId,
    });

    return response.status(201).json({ message: 'Idiom created successfully', idiom });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};