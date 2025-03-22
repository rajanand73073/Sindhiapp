import { Request, Response } from 'express';
import * as constants from '../../../utils/constant';
import Media from '../../../models/media';
import Configuration from '../../../models/configuration';
import IdiomView from '../../../models/idiomView';
import ProverbView from '../../../models/proverbView';
import Idiom from '../../../models/idiom';
import IdiomCategory from '../../../models/idiomCategory';
import Proverb from '../../../models/proverb';
import ProverbCategory from '../../../models/proverbCategory';
import IdiomCompletion from '../../../models/idiomCompletion';
import ProverbCompletion from '../../../models/proverbCompletion';
import IdiomCategoryCompletion from '../../../models/idiomCategoryCompletion';
import ProverbCategoryCompletion from '../../../models/proverbCategoryCompletion';

export const get = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const data = {
      homeMedia: null,
      lastView: null,
      idiomCompletionPercent: '0',
      proverbCompletionPercent: '0',
      quizCompletionPercent: '0',
    };

    const configuration: any = await Configuration.findOne({
      where: {
        domainId: user.domainId,
        status: constants.STATUS_ACTIVE,
      },
      include: [{ model: Media, as: 'homeMedia' }],
    });
    if (configuration?.homeMedia) {
      data.homeMedia = configuration.homeMedia;
    }

    const idiomView = await IdiomView.findOne({
      where: {
        userId: user.id,
        domainId: user.domainId,
        status: constants.STATUS_ACTIVE,
      },
      order: [['createdAt', 'DESC']],
    });

    const proverbView = await ProverbView.findOne({
      where: {
        userId: user.id,
        domainId: user.domainId,
        status: constants.STATUS_ACTIVE,
      },
      order: [['createdAt', 'DESC']],
    });

    if (idiomView && proverbView) {
      if (idiomView.createdAt > proverbView.createdAt) {
        let idiom: any = await Idiom.findOne({
          where: {
            id: idiomView.idiomId,
            domainId: user.domainId,
            status: constants.STATUS_ACTIVE,
          },
          include: [
            {
              model: IdiomCategory,
              include: [
                { model: Media },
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
            },
          ],
        });
        if (idiom) {
          idiom = idiom.toJSON();
          let idiomCategory = idiom.idiomCategory;
          idiomCategory.completionPercent = 0;
          if (idiomCategory.idiomCategoryCompletions.length) {
            idiomCategory.completionPercent =
              idiomCategory.idiomCategoryCompletions[0].completionPercent;
          }
          delete idiomCategory.idiomCategoryCompletions;

          data.lastView = {
            type: constants.IDIOM,
            idiom: idiomCategory,
          };
        }
      } else {
        let proverb: any = await Proverb.findOne({
          where: {
            id: proverbView.proverbId,
            domainId: user.domainId,
            status: constants.STATUS_ACTIVE,
          },
          include: [
            {
              model: ProverbCategory,
              include: [
                { model: Media },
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
            },
          ],
        });
        if (proverb) {
          proverb = proverb.toJSON();
          let proverbCategory = proverb.proverbCategory;
          proverbCategory.completionPercent = 0;
          if (proverbCategory.proverbCategoryCompletions.length) {
            proverbCategory.completionPercent =
              proverbCategory.proverbCategoryCompletions[0].completionPercent;
          }
          delete proverbCategory.proverbCategoryCompletions;

          data.lastView = {
            type: constants.PROVERB,
            proverb: proverbCategory,
          };
        }
      }
    } else if (idiomView) {
      let idiom: any = await Idiom.findOne({
        where: {
          id: idiomView.idiomId,
          domainId: user.domainId,
          status: constants.STATUS_ACTIVE,
        },
        include: [
          {
            model: IdiomCategory,
            include: [
              { model: Media },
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
          },
        ],
      });
      if (idiom) {
        idiom = idiom.toJSON();
        let idiomCategory = idiom.idiomCategory;
        idiomCategory.completionPercent = 0;
        if (idiomCategory.idiomCategoryCompletions.length) {
          idiomCategory.completionPercent =
            idiomCategory.idiomCategoryCompletions[0].completionPercent;
        }
        delete idiomCategory.idiomCategoryCompletions;

        data.lastView = {
          type: constants.IDIOM,
          idiom: idiom.idiomCategory,
        };
      }
    } else if (proverbView) {
      let proverb: any = await Proverb.findOne({
        where: {
          id: proverbView.proverbId,
          domainId: user.domainId,
          status: constants.STATUS_ACTIVE,
        },
        include: [
          {
            model: ProverbCategory,
            include: [
              { model: Media },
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
          },
        ],
      });
      if (proverb) {
        proverb = proverb.toJSON();
        let proverbCategory = proverb.proverbCategory;
        proverbCategory.completionPercent = 0;
        if (proverbCategory.proverbCategoryCompletions.length) {
          proverbCategory.completionPercent =
            proverbCategory.proverbCategoryCompletions[0].completionPercent;
        }
        delete proverbCategory.proverbCategoryCompletions;

        data.lastView = {
          type: constants.PROVERB,
          proverb: proverb.proverbCategory,
        };
      }
    }

    const idiomCompletion = await IdiomCompletion.findOne({
      where: { userId: user.id, domainId: user.domainId },
    });
    if (idiomCompletion) {
      data.idiomCompletionPercent = idiomCompletion.completionPercent;
    }

    const proverbCompletion = await ProverbCompletion.findOne({
      where: { userId: user.id, domainId: user.domainId },
    });
    if (proverbCompletion) {
      data.proverbCompletionPercent = proverbCompletion.completionPercent;
    }

    return response.status(200).json({ success: true, data: data });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
