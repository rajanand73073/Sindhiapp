import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import IdiomCategory from '../../../models/idiomCategory';
import * as constants from '../../../utils/constant';
import IdiomCategoryLanguage from '../../../models/idiomCategoryLanguage';
import sequelize from '../../../services/sequelize';
import Media from '../../../models/media';
import Idiom from '../../../models/idiom';

export const categoryList = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const data: any = await IdiomCategory.findAndCountAll({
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
          model: IdiomCategoryLanguage,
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

    const data: any = await IdiomCategory.findOne({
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
          model: IdiomCategoryLanguage,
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
      const data = await IdiomCategory.create(
        {
          mediaId: requestData.mediaId,
          domainId: user.domainId,
          timezone: requestData.timezone,
        },
        {
          transaction: transaction,
        },
      );

      await IdiomCategoryLanguage.bulkCreate(
        requestData.idiomCategoryLanguages.map((idiomCategoryLanguage) => {
          return {
            idiomCategoryId: data.id,
            languageId: idiomCategoryLanguage.languageId,
            name: idiomCategoryLanguage.name,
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

    const data = await IdiomCategory.findOne({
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
      await IdiomCategory.update(requestData, {
        where: { id: data.id },
        transaction: transaction,
      });

      if (requestData.idiomCategoryLanguages?.length) {
        await IdiomCategoryLanguage.update(
          { status: constants.STATUS_DELETED },
          { where: { idiomCategoryId: data.id } },
        );

        await IdiomCategoryLanguage.bulkCreate(
          requestData.idiomCategoryLanguages.map((idiomCategoryLanguage) => {
            return {
              idiomCategoryId: data.id,
              languageId: idiomCategoryLanguage.languageId,
              name: idiomCategoryLanguage.name,
              domainId: user.domainId,
              timezone: requestData.timezone,
            };
          }),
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

    const data = await IdiomCategory.findOne({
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
      await IdiomCategory.update(
        { status: constants.STATUS_DELETED },
        {
          where: { id: data.id },
          transaction: transaction,
        },
      );

      await IdiomCategoryLanguage.update(
        { status: constants.STATUS_DELETED },
        { where: { idiomCategoryId: data.id } },
      );
    });

    await data.reload();

    return response.status(200).json({ success: true, data: data });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const idiomList = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const data: any = await Idiom.findAndCountAll({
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
          as: 'idiomUsageMedia',
        },
        {
          model: Media,
          as: 'idiomMeaningMedia',
        },
        {
          model: Media,
          as: 'idiomMedia',
        },
      ],
    });

    return response.status(200).json({ success: true, data: data });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const idiomGet = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const data: any = await Idiom.findOne({
      where: {
        domainId: user.domainId,
        status: { [Sequelize.Op.ne]: constants.STATUS_DELETED },
        id: requestData.id,
      },
      include: [
        {
          model: Media,
          as: 'idiomUsageMedia',
        },
        {
          model: Media,
          as: 'idiomMeaningMedia',
        },
        {
          model: Media,
          as: 'idiomMedia',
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

export const idiomAdd = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    requestData.domainId = user.domainId;
    const data = await Idiom.create(requestData);

    return response.status(200).json({ success: true, data: data });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const idiomEdit = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const data = await Idiom.findOne({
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

    await Idiom.update(requestData, {
      where: { id: data.id },
    });

    await data.reload();

    return response.status(200).json({ success: true, data: data });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const idiomRemove = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const data = await Idiom.findOne({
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

    await Idiom.update(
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
