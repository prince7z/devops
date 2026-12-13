import 'dotenv/config';
import { createClient } from 'redis';

const redisUrl = process.env.REDIS_URL;

if (!redisUrl) {
  throw new Error('REDIS_URL is not set');
}

export const redisClient = createClient({ url: redisUrl });

redisClient.on('error', (error: Error) => {
  console.error('Redis Client Error', error);
});

export async function connectRedis(): Promise<void> {
  if (!redisClient.isOpen) {
    await redisClient.connect();
  }
}