import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import IdiomCategory from '../../../models/idiomCategory';
import * as constants from '../../../utils/constant';
import IdiomCategoryLanguage from '../../../models/idiomCategoryLanguage';
import Media from '../../../models/media';
import Idiom from '../../../models/idiom';
import IdiomView from '../../../models/idiomView';
import IdiomCategoryCompletion from '../../../models/idiomCategoryCompletion';
import IdiomCompletion from '../../../models/idiomCompletion';

export const categoryList = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const idiomCategoryLanguageInclude = {
      model: IdiomCategoryLanguage,
      where: {
        domainId: user.domainId,
        status: constants.STATUS_ACTIVE,
        languageId: requestData.languageId,
      },
    };
    if (requestData.search) {
      idiomCategoryLanguageInclude.where[Sequelize.Op.or] = [
        { name: { [Sequelize.Op.like]: `%${requestData.search}%` } },
      ];
    }
    const data: any = await IdiomCategory.findAndCountAll({
      where: {
        domainId: user.domainId,
        status: constants.STATUS_ACTIVE,
      },
      distinct: true,
      offset: requestData.offset || 0,
      limit: requestData.limit || 50,
      order: [['createdAt', 'DESC']],
      include: [
        {
          model: Media,
        },
        idiomCategoryLanguageInclude,
        {
          model: IdiomCategoryCompletion,
          required: false,
          where: {
            domainId: user.domainId,
            userId: user.id,
            status: constants.STATUS_ACTIVE,
          },
        },
      ],
    });

    data.rows = data.rows.map((row) => {
      row = row.toJSON();

      row.idiomCategoryLanguage = row.idiomCategoryLanguages[0];
      delete row.idiomCategoryLanguages;

      row.completionPercent = 0;
      if (row.idiomCategoryCompletions.length) {
        row.completionPercent =
          row.idiomCategoryCompletions[0].completionPercent;
      }
      delete row.idiomCategoryCompletions;

      return row;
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

    let data: any = await IdiomCategory.findOne({
      where: {
        domainId: user.domainId,
        status: constants.STATUS_ACTIVE,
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
            status: constants.STATUS_ACTIVE,
            languageId: requestData.languageId,
          },
        },
        {
          model: IdiomCategoryCompletion,
          required: false,
          where: {
            domainId: user.domainId,
            userId: user.id,
            status: constants.STATUS_ACTIVE,
          },
        },
      ],
    });

    if (!data) {
      return response
        .status(400)
        .json({ success: false, error: 'Record not found' });
    }

    data = data.toJSON();

    data.idiomCategoryLanguage = data.idiomCategoryLanguages[0];
    delete data.idiomCategoryLanguages;

    data.completionPercent = 0;
    if (data.idiomCategoryCompletions.length) {
      data.completionPercent =
        data.idiomCategoryCompletions[0].completionPercent;
    }
    delete data.idiomCategoryCompletions;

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
        status: constants.STATUS_ACTIVE,
        idiomCategoryId: requestData.idiomCategoryId,
      },
      distinct: true,
      offset: requestData.offset || 0,
      limit: requestData.limit || 50,
      order: [['priority', 'ASC']],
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
        status: constants.STATUS_ACTIVE,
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

export const idiomViewAdd = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const data: any = await Idiom.findOne({
      where: {
        domainId: user.domainId,
        status: constants.STATUS_ACTIVE,
        id: requestData.id,
      },
    });

    if (!data) {
      return response
        .status(400)
        .json({ success: false, error: 'Record not found' });
    }

    const idiomView = await IdiomView.create({
      idiomId: requestData.id,
      userId: user.id,
      domainId: user.domainId,
      timezone: requestData.timezone,
    });

    let idiomCategoryCompletion = await IdiomCategoryCompletion.findOne({
      where: {
        userId: user.id,
        domainId: user.domainId,
      },
    });
    if (!idiomCategoryCompletion) {
      idiomCategoryCompletion = await IdiomCategoryCompletion.create({
        idiomCategoryId: data.idiomCategoryId,
        userId: user.id,
        domainId: user.domainId,
        timezone: requestData.timezone,
      });
    }

    const [totalCount, totalViewCount] = await Promise.all([
      Idiom.count({
        where: {
          status: constants.STATUS_ACTIVE,
          domainId: user.domainId,
          idiomCategoryId: data.idiomCategoryId,
        },
      }),
      IdiomView.count({
        distinct: true,
        col: 'idiomId',
        where: {
          status: constants.STATUS_ACTIVE,
          userId: user.id,
          domainId: user.domainId,
        },
        include: [
          {
            model: Idiom,
            where: {
              idiomCategoryId: data.idiomCategoryId,
            },
          },
        ],
      }),
    ]);

    idiomCategoryCompletion.completionPercent = (
      (totalViewCount / totalCount) *
      100
    ).toString();
    await idiomCategoryCompletion.save();

    let idiomCompletion = await IdiomCompletion.findOne({
      where: {
        userId: user.id,
        domainId: user.domainId,
      },
    });
    if (!idiomCompletion) {
      idiomCompletion = await IdiomCompletion.create({
        userId: user.id,
        domainId: user.domainId,
        timezone: requestData.timezone,
      });
    }

    const [totalCountAll, totalViewCountAll] = await Promise.all([
      Idiom.count({
        where: {
          status: constants.STATUS_ACTIVE,
          domainId: user.domainId,
        },
      }),
      IdiomView.count({
        distinct: true,
        col: 'idiomId',
        where: {
          status: constants.STATUS_ACTIVE,
          userId: user.id,
          domainId: user.domainId,
        },
      }),
    ]);

    idiomCompletion.completionPercent = (
      (totalViewCountAll / totalCountAll) *
      100
    ).toString();
    await idiomCompletion.save();

    return response.status(200).json({ success: true, data: idiomView });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
