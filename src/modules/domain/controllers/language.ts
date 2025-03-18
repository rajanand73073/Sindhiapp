import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import Language from '../../../models/language';
import DomainLanguage from '../../../models/domainLanguage';
import * as constants from '../../../utils/constant';

export const languageList = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const data: any = await Language.findAndCountAll({
      where: {
        status: 'ACTIVE',
      },
      distinct: true,
      offset: requestData.offset || 0,
      limit: requestData.limit || 50,
      order: [['name', 'ASC']],
    });

    return response.status(200).json({ success: true, data: data });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const list = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const data: any = await DomainLanguage.findAndCountAll({
      where: {
        status: { [Sequelize.Op.ne]: 'DELETED' },
        domainId: user.id,
      },
      distinct: true,
      offset: requestData.offset || 0,
      limit: requestData.limit || 50,
      order: [['createdAt', 'DESC']],
      include: [{ model: Language }],
    });

    return response.status(200).json({ success: true, data: data });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const add = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const domainLanguage = await DomainLanguage.findOne({
      where: {
        status: { [Sequelize.Op.ne]: 'DELETED' },
        domainId: user.id,
        languageId: requestData.languageId,
      },
    });
    if (domainLanguage) {
      return response.status(400).json({
        success: false,
        error: 'The language has already been selected.',
      });
    }

    const data = await DomainLanguage.create({
      domainId: user.id,
      languageId: requestData.languageId,
    });

    return response.status(200).json({ success: true, data: data });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const remove = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const domainLanguage = await DomainLanguage.findOne({
      where: {
        status: { [Sequelize.Op.ne]: 'DELETED' },
        domainId: user.id,
        id: requestData.id,
      },
    });
    if (!domainLanguage) {
      return response.status(400).json({
        success: false,
        error: 'Record not found',
      });
    }

    domainLanguage.status = constants.STATUS_DELETED;
    await domainLanguage.save();

    return response.status(200).json({ success: true, data: domainLanguage });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
