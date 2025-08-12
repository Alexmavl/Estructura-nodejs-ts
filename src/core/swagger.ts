import swaggerJSDoc from 'swagger-jsdoc';
import { Express } from 'express';
import swaggerUi from 'swagger-ui-express';

export function setupSwagger(app: Express) {
    const swaggerSpec = swaggerJSDoc({
        definition: {
            openapi: '3.0.3',
            info: {
                title: 'Backend API',
                version: '1.0.0',
                description: 'Documentación del API con Swagger'
            },
            servers: [ { url: 'http://localhost:3000' } ]
        },
        apis: [ 'src/**/*.routes.ts', 'src/app.ts' ] // aquí leerá los JSDoc
    });

    app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}