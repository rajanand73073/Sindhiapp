import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import * as constants from '../../../utils/constant';
import DomainLanguage from '../../../models/domainLanguage';
import Language from '../../../models/language';

export const list = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const data: any = await DomainLanguage.findAndCountAll({
      where: {
        domainId: user.domainId,
        status: constants.STATUS_ACTIVE,
      },
      distinct: true,
      offset: requestData.offset || 0,
      limit: requestData.limit || 50,
      order: [[Sequelize.col(`language.name`), 'ASC']],
      include: [
        {
          model: Language,
          where: {
            status: constants.STATUS_ACTIVE,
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
