
import swaggerJSDoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Mental Health Support Platform API',
      version: '1.0.0',
      description: 'API documentation for the Mental Health Support Platform',
    },
    servers: [
      {
        url: 'https://api.mentalhealthplatform.com/v1',
      },
    ],
  },
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;
