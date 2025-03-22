import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import ProverbCategory from '../../../models/proverbCategory';
import * as constants from '../../../utils/constant';
import ProverbCategoryLanguage from '../../../models/proverbCategoryLanguage';
import sequelize from '../../../services/sequelize';
import Media from '../../../models/media';
import Proverb from '../../../models/proverb';

export const categoryList = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const data: any = await ProverbCategory.findAndCountAll({
      where: {
        domainId: user.domainId,
        status: { [Sequelize.Op.ne]: constants.STATUS_DELETED },
      },
      distinct: true,
      offset: requestData.offset || 0,
      limit: requestData.limit || 50,
      order: [['createdAt', 'DESC']],
      include: [
        {
          model: Media,
        },
        {
          model: ProverbCategoryLanguage,
          where: {
            domainId: user.domainId,
            status: { [Sequelize.Op.ne]: constants.STATUS_DELETED },
          },
        },
      ],
    });

    return response.status(200).json({ success: true, data: data });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const categoryGet = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const data: any = await ProverbCategory.findOne({
      where: {
        domainId: user.domainId,
        status: { [Sequelize.Op.ne]: constants.STATUS_DELETED },
        id: requestData.id,
      },
      include: [
        {
          model: Media,
        },
        {
          model: ProverbCategoryLanguage,
          where: {
            domainId: user.domainId,
            status: { [Sequelize.Op.ne]: constants.STATUS_DELETED },
          },
        },
      ],
    });

    if (!data) {
      return response
        .status(400)
        .json({ success: false, error: 'Record not found' });
    }

    return response.status(200).json({ success: true, data: data });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const categoryAdd = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const data = await sequelize.transaction(async (transaction) => {
      const data = await ProverbCategory.create(
        {
          mediaId: requestData.mediaId,
          domainId: user.domainId,
          timezone: requestData.timezone,
        },
        {
          transaction: transaction,
        },
      );

      await ProverbCategoryLanguage.bulkCreate(
        requestData.proverbCategoryLanguages.map((proverbCategoryLanguage) => {
          return {
            proverbCategoryId: data.id,
            languageId: proverbCategoryLanguage.languageId,
            name: proverbCategoryLanguage.name,
            domainId: user.domainId,
            timezone: requestData.timezone,
          };
        }),
        { transaction: transaction },
      );

      return data;
    });

    return response.status(200).json({ success: true, data: data });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const categoryEdit = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const data = await ProverbCategory.findOne({
      where: {
        domainId: user.domainId,
        status: { [Sequelize.Op.ne]: constants.STATUS_DELETED },
        id: requestData.id,
      },
    });

    if (!data) {
      return response
        .status(400)
        .json({ success: false, error: 'Record not found' });
    }

    await sequelize.transaction(async (transaction) => {
      await ProverbCategory.update(requestData, {
        where: { id: data.id },
        transaction: transaction,
      });

      if (requestData.proverbCategoryLanguages?.length) {
        await ProverbCategoryLanguage.update(
          { status: constants.STATUS_DELETED },
          { where: { proverbCategoryId: data.id } },
        );

        await ProverbCategoryLanguage.bulkCreate(
          requestData.proverbCategoryLanguages.map(
            (proverbCategoryLanguage) => {
              return {
                proverbCategoryId: data.id,
                languageId: proverbCategoryLanguage.languageId,
                name: proverbCategoryLanguage.name,
                domainId: user.domainId,
                timezone: requestData.timezone,
              };
            },
          ),
          { transaction: transaction },
        );
      }
    });

    await data.reload();

    return response.status(200).json({ success: true, data: data });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const categoryRemove = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const data = await ProverbCategory.findOne({
      where: {
        domainId: user.domainId,
        status: { [Sequelize.Op.ne]: constants.STATUS_DELETED },
        id: requestData.id,
      },
    });

    if (!data) {
      return response
        .status(400)
        .json({ success: false, error: 'Record not found' });
    }

    await sequelize.transaction(async (transaction) => {
      await ProverbCategory.update(
        { status: constants.STATUS_DELETED },
        {
          where: { id: data.id },
          transaction: transaction,
        },
      );

      await ProverbCategoryLanguage.update(
        { status: constants.STATUS_DELETED },
        { where: { proverbCategoryId: data.id } },
      );
    });

    await data.reload();

    return response.status(200).json({ success: true, data: data });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const proverbList = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const data: any = await Proverb.findAndCountAll({
      where: {
        domainId: user.domainId,
        status: { [Sequelize.Op.ne]: constants.STATUS_DELETED },
      },
      distinct: true,
      offset: requestData.offset || 0,
      limit: requestData.limit || 50,
      order: [['createdAt', 'DESC']],
      include: [
        {
          model: Media,
          as: 'proverbUsageMedia',
        },
        {
          model: Media,
          as: 'proverbMeaningMedia',
        },
        {
          model: Media,
          as: 'proverbMedia',
        },
      ],
    });

    return response.status(200).json({ success: true, data: data });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const proverbGet = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const data: any = await Proverb.findOne({
      where: {
        domainId: user.domainId,
        status: { [Sequelize.Op.ne]: constants.STATUS_DELETED },
        id: requestData.id,
      },
      include: [
        {
          model: Media,
          as: 'proverbUsageMedia',
        },
        {
          model: Media,
          as: 'proverbMeaningMedia',
        },
        {
          model: Media,
          as: 'proverbMedia',
        },
      ],
    });

    if (!data) {
      return response
        .status(400)
        .json({ success: false, error: 'Record not found' });
    }

    return response.status(200).json({ success: true, data: data });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const proverbAdd = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    requestData.domainId = user.domainId;
    const data = await Proverb.create(requestData);

    return response.status(200).json({ success: true, data: data });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const proverbEdit = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const data = await Proverb.findOne({
      where: {
        domainId: user.domainId,
        status: { [Sequelize.Op.ne]: constants.STATUS_DELETED },
        id: requestData.id,
      },
    });

    if (!data) {
      return response
        .status(400)
        .json({ success: false, error: 'Record not found' });
    }

    await Proverb.update(requestData, {
      where: { id: data.id },
    });

    await data.reload();

    return response.status(200).json({ success: true, data: data });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const proverbRemove = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const data = await Proverb.findOne({
      where: {
        domainId: user.domainId,
        status: { [Sequelize.Op.ne]: constants.STATUS_DELETED },
        id: requestData.id,
      },
    });

    if (!data) {
      return response
        .status(400)
        .json({ success: false, error: 'Record not found' });
    }

    await Proverb.update(
      { status: constants.STATUS_DELETED },
      {
        where: { id: data.id },
      },
    );

    await data.reload();

    return response.status(200).json({ success: true, data: data });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
