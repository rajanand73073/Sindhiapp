import { Request, Response } from 'express';
import Media from '../../../models/media';
import * as awsService from '../../../services/aws';

export const add = async (request: Request, response: Response) => {
  try {
    const user: any = request.user;
    const files: any = request.files;

    if (!files || !files.length) {
      return response
        .status(400)
        .json({ success: false, error: 'Atleast one file is required' });
    }

    const data = [];
    for (const file of files) {
      const url = await awsService.uploadFileToS3(
        file.path,
        file.filename,
        file.mimetype,
        user.domainId,
      );
      data.push({
        url: url,
        type: file.mimetype,
        createdBy: user.id,
        ownerId: user.id,
        domainId: user.domainId,
      });
    }
    const medias = await Media.bulkCreate(data);

    return response.status(200).json({ success: true, data: medias });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
