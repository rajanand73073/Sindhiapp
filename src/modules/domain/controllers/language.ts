import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import Domain from '../../../models/domain';
import Language from '../../../models/language';
import DomainLanguage from '../../../models/domainLanguage';

export const add = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const domainId = user.id;
    const { languageId } = request.body;

    const domain = await Domain.findOne({
      where: {
        id: domainId,
        status: { [Sequelize.Op.ne]: 'DELETED' },
      },
    });
    if (!domain) {
      return response
        .status(400)
        .json({ success: false, error: 'Domain not found' });
    }
    const existingLanguage = await DomainLanguage.findOne({
      where: {
        languageId,
        status: {
          [Sequelize.Op.ne]: 'DELETED',
        },
        domainId,
      },
    });
    if (existingLanguage) {
      return response
        .status(400)
        .json({ success: false, error: 'Domain language already exists' });
    }

    let language = await Language.findOne({
      where: {
        id: languageId,
        status: { [Sequelize.Op.ne]: 'DELETED' },
      },
    });

    if (!language) {
      return response
        .status(400)
        .json({ success: false, error: 'Language not found' });
    }

    const Domainlanguage = await DomainLanguage.create({
      domainId,
      languageId,
    });
    response.status(200).json({ success: true, data: Domainlanguage });
  } catch (error) {
    response.status(500).json({ success: false, error: error.message });
  }
};

export const edit = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const domainId = user.id;
    const { languageId, id } = request.body;

    const domainLanguage = await DomainLanguage.findOne({
      where: {
        id,
        status: { [Sequelize.Op.ne]: 'DELETED' },
        domainId,
      },
    });

    if (!domainLanguage) {
      return response
        .status(400)
        .json({ success: false, error: 'Domain language not found' });
    }

    const existingLanguage = await DomainLanguage.findOne({
      where: {
        languageId,
        status: { [Sequelize.Op.ne]: 'DELETED' },
        id: { [Sequelize.Op.ne]: id },
        domainId,
      },
    });

    if (existingLanguage) {
      return response
        .status(400)
        .json({ success: false, error: 'Domain language already exists' });
    }

    const language = await Language.findOne({
      where: {
        id: languageId,
        status: { [Sequelize.Op.ne]: 'DELETED' },
      },
    });

    if (!language) {
      return response
        .status(400)
        .json({ success: false, error: 'Language not found' });
    }
    await domainLanguage.update({ languageId });

    response.status(200).json({ success: true, data: domainLanguage });
  } catch (error) {
    response.status(500).json({ success: false, error: error.message });
  }
};

export const remove = async (request: Request, response: Response) => {
  try {
    const { id } = request.body;
    const user: any = request.user;
    const domainId = user.id;

    const domainLanguage = await DomainLanguage.findOne({
      where: {
        id,
        status: { [Sequelize.Op.ne]: 'DELETED' },
        domainId,
      },
    });

    if (!domainLanguage)
      return response
        .status(400)
        .json({ success: false, error: 'Domain language not found' });
    await domainLanguage.update({ status: 'DELETED' });
    response.status(200).json({ success: true, data: null });
  } catch (error) {
    response.status(500).json({ success: false, error: error.message });
  }
};

export const list = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const domainId = user.id;

    let languages = await DomainLanguage.findAll({
      where: {
        status: {
          [Sequelize.Op.ne]: 'DELETED',
        },
        domainId,
      },
      include: [
        {
          model: Language,
          as: 'language',
          where: {
            status: { [Sequelize.Op.ne]: 'DELETED' },
          },
        },
      ],
    });
    return response.status(200).json({
      success: true,
      data: languages,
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
    const domainId = user.id;

    let language = await DomainLanguage.findOne({
      where: {
        id: id,
        status: {
          [Sequelize.Op.ne]: 'DELETED',
        },
        domainId,
      },
    });

    if (!language) {
      return response
        .status(400)
        .json({ success: false, error: 'Domain language not found' });
    }

    return response.status(200).json({
      success: true,
      data: language,
    });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
