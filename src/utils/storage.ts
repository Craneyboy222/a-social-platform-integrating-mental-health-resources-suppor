import AWS from 'aws-sdk';
import { logError } from './logging';

const s3 = new AWS.S3();

export const uploadFile = async (bucket: string, key: string, body: Buffer) => {
  try {
    await s3.putObject({ Bucket: bucket, Key: key, Body: body }).promise();
  } catch (error) {
    logError('Error uploading file', error);
  }
};

export const downloadFile = async (bucket: string, key: string): Promise<Buffer | null> => {
  try {
    const data = await s3.getObject({ Bucket: bucket, Key: key }).promise();
    return data.Body as Buffer;
  } catch (error) {
    logError('Error downloading file', error);
    return null;
  }
};