
import express from 'express';
import pinoHttp from 'pino-http';
import { logger } from './core/logger';
import { setupSwagger } from './core/swagger';
import AppDataSource from './core/db/data-source';
import userRoutes from './modules/users/user.routes';

// (Opcional)
import cors from 'cors';
import helmet from 'helmet';

const app = express();

app.use(express.json());
app.use(pinoHttp({ logger }));
app.use(cors());
app.use(helmet());

// Swagger UI en /docs
setupSwagger(app);

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Healthcheck de la aplicación
 *     responses:
 *       200:
 *         description: OK
 */
app.get('/health', (_req, res) => {
    res.json({ status: 'ok', uptime: process.uptime() });
});

/**
 * @swagger
 * /health/db:
 *   get:
 *     summary: Healthcheck de la base de datos
 *     responses:
 *       200: { description: Conexión OK }
 *       500: { description: Falla de conexión }
 */
app.get('/health/db', async (_req, res) => {
    try {
        await AppDataSource.query('SELECT 1 AS ok');
        res.json({ status: 'ok' });
    } catch (err) {
        res.status(500).json({ status: 'down', error: (err as Error).message });
    }
});

// Rutas de features
app.use('/api/users', userRoutes);

export default app;