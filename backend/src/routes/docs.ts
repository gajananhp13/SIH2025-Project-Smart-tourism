import { Router } from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerJSDoc from 'swagger-jsdoc';

const router = Router();
const specs = swaggerJSDoc({
  definition: {
    openapi: '3.0.0',
    info: { title: 'Smart Tourist Safety API', version: '0.1.0' },
    servers: [{ url: process.env.BASE_URL || 'http://localhost:4000' }],
    components: { securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } } },
    security: [{ bearerAuth: [] }],
  },
  apis: ['./src/controllers/*.ts','./src/routes/*.ts'],
});
router.use('/', swaggerUi.serve, swaggerUi.setup(specs));
export default router;
