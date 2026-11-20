import { Redis } from '@upstash/redis';
import config from './config';

// Adjust path if necessary to match your config file location

// Initialize the Upstash Serverless Redis Client using your config values
const redis = new Redis({
  url: config.UPSTASH_REDIS_REST_URL,
  token: config.UPSTASH_REDIS_REST_TOKEN,
});

export default redis;