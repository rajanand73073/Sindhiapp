import { Request, Response } from 'express';
import * as Sequelize from 'sequelize';
import * as constants from '../../../utils/constant';
import Media from '../../../models/media';
import Configuration from '../../../models/configuration';

export const get = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    const data = await Configuration.findOne({
      where: {
        domainId: user.domainId,
        status: { [Sequelize.Op.ne]: constants.STATUS_DELETED },
      },
      include: [{ model: Media, as: 'homeMedia' }],
    });

    return response.status(200).json({ success: true, data: data });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

export const edit = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const requestData = request.body;

    let data = await Configuration.findOne({
      where: {
        domainId: user.domainId,
        status: { [Sequelize.Op.ne]: constants.STATUS_DELETED },
      },
    });
    if (data) {
      await Configuration.update(requestData, { where: { id: data.id } });
      await data.reload();
    } else {
      requestData.domainId = user.domainId;
      data = await Configuration.create(requestData);
    }

    return response.status(200).json({ success: true, data: data });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
