import swaggerJSDoc from 'swagger-jsdoc';
import dotenv from 'dotenv';

dotenv.config();

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Task Manager API',
      version: '1.0.0',
      description: 'API documentation for our task manager backend'
    },
    servers: [
      {
        url: process.env.NODE_ENV =="devlopment" ? 'http://localhost:3000':"https://dugsiye-menter.onrender.com"
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ]
  },
  apis: ['./routers/*.js'] // Where your route files live
};

export const swaggerSpec = swaggerJSDoc(options);
