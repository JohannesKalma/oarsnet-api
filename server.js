import express from 'express';
import createError from 'http-errors';
import 'dotenv-flow/config';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import morgan from 'morgan';
import pino from 'pino';
import {logger} from './lib/logger.js';

// Static Imports at the top
import indexRoutes from './routes/index.js';
import { initializeCache } from './lib/initCache.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3335;

// 2. Create a custom stream bridge for Morgan
const morganStream = {
  write: (message) => {
    // Pipe Morgan lines into Pino's info level (trim trailing newlines)
    logger.info(message.trim());
  }
};

// Global Middlewares
app.use(morgan('combined', { stream: morganStream })); // Logging middleware
app.use(express.json()); // Added standard body parser
app.use(express.urlencoded({ extended: true }));

await initializeCache();

const registeredEndpoints = [];

// Helper to extract routes from a router instance
const extractRoutesFromRouter = (router, basePath = '') => {
  if (!router || !router.stack) return;

  router.stack.forEach((layer) => {
    if (layer.route) {
      const methods = Object.keys(layer.route.methods).map((m) => m.toUpperCase());
      const subPath = layer.route.path === '/' ? '' : layer.route.path;

      registeredEndpoints.push({
        methods,
        path: `${basePath}${subPath}` || '/'
      });
    }
  });
};

// Autoload feature routes
const autoloadRoutes = async () => {
  const routesPath = path.join(__dirname, 'routes');
  const files = await fs.readdir(routesPath);

  for (const file of files) {
    // 👈 Ignore index.js to prevent mounting it twice at /index
    if (file.endsWith('.js') && file !== 'index.js') {
      const filePath = path.join(routesPath, file);
      const fileUrl = pathToFileURL(filePath).href;

      const module = await import(fileUrl);
      const route = module.default;

      const routeName = file.split('.')[0];
      const routePath = `/${routeName}`;

      app.use(routePath, route);
      extractRoutesFromRouter(route, routePath);

      logger.info(`Loaded route: ${routePath} -> routes/${file}`);
    }
  }
};

await autoloadRoutes();

// Mount root router & extract its routes dynamically
app.use('/', indexRoutes);
extractRoutesFromRouter(indexRoutes, '');

// 📍 Endpoint route inspector
app.get('/routes', (req, res) => {
  // Combine dynamically collected routes with /routes itself
  const allRoutes = [
    ...registeredEndpoints,
    { methods: ['GET'], path: '/routes' }
  ];

  res.json({
    total: allRoutes.length,
    endpoints: allRoutes
  });
});

// -----------------------------------------
// ERROR HANDLING MIDDLEWARE
// -----------------------------------------
// Catch 404
app.use((req, res, next) => {
  next(createError(404, `The pathway '${req.originalUrl}' was not found.`));
});

// Global Error Handler
app.use((err, req, res, next) => {
  logger.error(`[ERROR] Status: ${err.status || 500} - ${err.message}`);

  const statusCode = err.status || 500;
  res.status(statusCode);

  res.json({
    error: statusCode,
    message: err.message || 'An internal server error occurred.'
  });
});

app.listen(PORT, () => {
  logger.info(`Server running at http://localhost:${PORT}`);
  logger.info(`View endpoints at http://localhost:${PORT}/routes`);
});