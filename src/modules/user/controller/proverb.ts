import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import ProverbCategory from '../../../models/proverbCategory';
import * as constants from '../../../utils/constant';
import ProverbCategoryLanguage from '../../../models/proverbCategoryLanguage';
import Media from '../../../models/media';
import Proverb from '../../../models/proverb';
import ProverbView from '../../../models/proverbView';
import ProverbCategoryCompletion from '../../../models/proverbCategoryCompletion';
import ProverbCompletion from '../../../models/proverbCompletion';

export const categoryList = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const proverbCategoryLanguageInclude = {
      model: ProverbCategoryLanguage,
      where: {
        domainId: user.domainId,
        status: constants.STATUS_ACTIVE,
        languageId: requestData.languageId,
      },
    };
    if (requestData.search) {
      proverbCategoryLanguageInclude.where[Sequelize.Op.or] = [
        { name: { [Sequelize.Op.like]: `%${requestData.search}%` } },
      ];
    }
    const data: any = await ProverbCategory.findAndCountAll({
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
        proverbCategoryLanguageInclude,
        {
          model: ProverbCategoryCompletion,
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

      row.proverbCategoryLanguage = row.proverbCategoryLanguages[0];
      delete row.proverbCategoryLanguages;

      row.completionPercent = 0;
      if (row.proverbCategoryCompletions.length) {
        row.completionPercent =
          row.proverbCategoryCompletions[0].completionPercent;
      }
      delete row.proverbCategoryCompletions;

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

    let data: any = await ProverbCategory.findOne({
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
          model: ProverbCategoryLanguage,
          where: {
            domainId: user.domainId,
            status: constants.STATUS_ACTIVE,
            languageId: requestData.languageId,
          },
        },
        {
          model: ProverbCategoryCompletion,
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

    data.proverbCategoryLanguage = data.proverbCategoryLanguages[0];
    delete data.proverbCategoryLanguages;

    data.completionPercent = 0;
    if (data.proverbCategoryCompletions.length) {
      data.completionPercent =
        data.proverbCategoryCompletions[0].completionPercent;
    }
    delete data.proverbCategoryCompletions;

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
        status: constants.STATUS_ACTIVE,
        proverbCategoryId: requestData.proverbCategoryId,
      },
      distinct: true,
      offset: requestData.offset || 0,
      limit: requestData.limit || 50,
      order: [['priority', 'ASC']],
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
        status: constants.STATUS_ACTIVE,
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

export const proverbViewAdd = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const data: any = await Proverb.findOne({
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

    const proverbView = await ProverbView.create({
      proverbId: requestData.id,
      userId: user.id,
      domainId: user.domainId,
      timezone: requestData.timezone,
    });

    let proverbCategoryCompletion = await ProverbCategoryCompletion.findOne({
      where: {
        userId: user.id,
        domainId: user.domainId,
      },
    });
    if (!proverbCategoryCompletion) {
      proverbCategoryCompletion = await ProverbCategoryCompletion.create({
        proverbCategoryId: data.proverbCategoryId,
        userId: user.id,
        domainId: user.domainId,
        timezone: requestData.timezone,
      });
    }

    const [totalCount, totalViewCount] = await Promise.all([
      Proverb.count({
        where: {
          status: constants.STATUS_ACTIVE,
          domainId: user.domainId,
          proverbCategoryId: data.proverbCategoryId,
        },
      }),
      ProverbView.count({
        distinct: true,
        col: 'proverbId',
        where: {
          status: constants.STATUS_ACTIVE,
          userId: user.id,
          domainId: user.domainId,
        },
        include: [
          {
            model: Proverb,
            where: {
              proverbCategoryId: data.proverbCategoryId,
            },
          },
        ],
      }),
    ]);

    proverbCategoryCompletion.completionPercent = (
      (totalViewCount / totalCount) *
      100
    ).toString();
    await proverbCategoryCompletion.save();

    let proverbCompletion = await ProverbCompletion.findOne({
      where: {
        userId: user.id,
        domainId: user.domainId,
      },
    });
    if (!proverbCompletion) {
      proverbCompletion = await ProverbCompletion.create({
        userId: user.id,
        domainId: user.domainId,
        timezone: requestData.timezone,
      });
    }

    const [totalCountAll, totalViewCountAll] = await Promise.all([
      Proverb.count({
        where: {
          status: constants.STATUS_ACTIVE,
          domainId: user.domainId,
        },
      }),
      ProverbView.count({
        distinct: true,
        col: 'proverbId',
        where: {
          status: constants.STATUS_ACTIVE,
          userId: user.id,
          domainId: user.domainId,
        },
      }),
    ]);

    proverbCompletion.completionPercent = (
      (totalViewCountAll / totalCountAll) *
      100
    ).toString();
    await proverbCompletion.save();

    return response.status(200).json({ success: true, data: proverbView });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
