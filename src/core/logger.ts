
import pino from 'pino';
import { config } from './config';

const isProd = config.env === 'production';

export const logger = pino({
  level: config.logLevel,
  transport: !isProd
    ? { target: 'pino-pretty', options: { translateTime: 'SYS:standard' } }
    : undefined
});