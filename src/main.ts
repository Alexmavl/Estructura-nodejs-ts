import 'reflect-metadata';
import { config } from './core/config';
import { logger } from './core/logger';
import AppDataSource from './core/db/data-source';
import app from './app';

async function bootstrap() {
  try {
    await AppDataSource.initialize();
    app.listen(config.port, () => logger.info(`API running at http://localhost:${config.port}`));
  } catch (err) {
    logger.error({ err }, 'Failed to initialize DB');
    process.exit(1);
  }
}

bootstrap();