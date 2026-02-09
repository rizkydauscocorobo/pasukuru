import { configDotenv } from 'dotenv';
import { createCipheriv, createDecipheriv, randomBytes, scrypt } from 'crypto';
import { promisify } from 'util';

configDotenv({ path: `${__dirname}/../../.env.${process.env.NODE_ENV}` });

export const ENCRYPTION_PASSWORD = process.env.ENCRYPTION_PASSWORD;

export const encrypt = async (data: string, iv: Buffer): Promise<Buffer> => {
  const key = (await promisify(scrypt)(
    ENCRYPTION_PASSWORD,
    'salt',
    32,
  )) as Buffer;
  const cipher = createCipheriv('aes-256-ctr', key, iv);
  const encryptedData = Buffer.concat([cipher.update(data), cipher.final()]);
  return encryptedData;
};
