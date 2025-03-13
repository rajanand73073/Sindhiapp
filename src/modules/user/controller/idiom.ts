import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import Idiom from '../../../models/idiom';
import Media from '../../../models/media';

export const list = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    let idioms = await Idiom.findAll({
      where: {
        status: 'ACTIVE',
        domainId: user.domainId,
      },
      include: [
        { model: Media, as: 'meaningAudio' },
        { model: Media, as: 'usageAudio' },
      ],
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
        status: 'ACTIVE',
        domainId: domainId,
      },
      include: [
        { model: Media, as: 'meaningAudio' },
        { model: Media, as: 'usageAudio' },
      ],
    });

    if (!idiom) {
      return response
        .status(400)
        .json({ success: false, error: 'Idiom not found' });
    }

    return response.status(200).json({
      success: true,
      datat: idiom,
    });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
