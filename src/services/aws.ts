import {
  GetObjectCommand,
  PutObjectCommand,
  PutObjectCommandInput,
  S3Client,
} from '@aws-sdk/client-s3';
import config from '../config/config';

import * as fs from 'fs';

const s3 = new S3Client({
  region: config.AWS_S3_REGION,
  credentials: {
    accessKeyId: config.AWS_S3_ACCESS_KEY_ID,
    secretAccessKey: config.AWS_S3_SECRET_ACCESS_KEY,
  },
});

export const uploadFileToS3 = async (filePath, key, contentType, domainId) => {
  try {
    const fileStream = fs.createReadStream(filePath);

    const uploadParams: PutObjectCommandInput = {
      Bucket: config.AWS_S3_BUCKET_NAME,
      Key: domainId + '/' + key,
      Body: fileStream,
      ContentType: contentType,
      ACL: 'public-read',
    };

    await s3.send(new PutObjectCommand(uploadParams));

    const fileUrl = `https://${config.AWS_S3_BUCKET_NAME}.s3.${config.AWS_S3_REGION}.amazonaws.com/${uploadParams.Key}`;

    fs.unlink(filePath, (err) => {
      if (err) {
        console.error(err);
      }
    });

    return fileUrl;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const downloadFromS3 = async (key) => {
  try {
    const command = new GetObjectCommand({
      Bucket: config.AWS_S3_BUCKET_NAME,
      Key: key,
    });
    const { Body } = await s3.send(command);
    return Body;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
