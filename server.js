import express from 'express';
import createError from 'http-errors';
import 'dotenv-flow/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import morgan from "morgan";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(morgan('dev'));
const PORT = process.env.PORT || 3335;

import { cache } from './lib/cacheManager.js';

import { initializeCache } from './lib/initCache.js';
await initializeCache();

const autoloadRoutes = async () => {
    const routesPath = path.join(__dirname, 'routes');
    const files = fs.readdirSync(routesPath);

    for (const file of files) {
        if (file.endsWith('.js')) {
            const filePath = path.join(routesPath, file);

            // Dynamic import requires a file:// URL on Windows, pathToFileURL handles this safely
            const fileUrl = new URL(`file://${filePath}`);

            // Dynamically import the module
            const module = await import(fileUrl);

            // ES Modules export dynamically as module.default
            const route = module.default;

            const routeName = file.split('.')[0];
            const routePath = `/${routeName}`;

            app.use(routePath, route);
            console.log(`Loaded route: ${routePath} -> routes/${file}`);
        }
    }
}

await autoloadRoutes();

import index from './routes/index.js';
import { error } from 'console';
app.use('/', index)

// -----------------------------------------
// ERROR HANDLING MIDDLEWARE
// -----------------------------------------
// Catch 404
app.use((req, res, next) => {
    next(createError(404, `The pathway '${req.originalUrl}' was not found.`));
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(`[ERROR] Status: ${err.status || 500} - ${err.message}`);

    const statusCode = err.status || 500;
    res.status(statusCode);

    let errorResponse = {}
    if (statusCode === 404) {
        errorResponse = { error: statusCode, message: err.message };
    } else {
        errorResponse = {
            error: statusCode,
            message: err.message || "An internal server error occurred."
        };
    }

    res.json(errorResponse);

});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});