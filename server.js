import express from 'express';
import createError from 'http-errors';
import 'dotenv-flow/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url'; // 👈 Added pathToFileURL
import morgan from "morgan";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(morgan('dev'));
const PORT = process.env.PORT || 3335;

import { initializeCache } from './lib/initCache.js';
await initializeCache();

const registeredEndpoints = [];

const autoloadRoutes = async () => {
    const routesPath = path.join(__dirname, 'routes');
    const files = fs.readdirSync(routesPath);

    for (const file of files) {
        if (file.endsWith('.js')) {
            const filePath = path.join(routesPath, file);

            const fileUrl = pathToFileURL(filePath).href;
            // Dynamically import the module
            const module = await import(fileUrl);

            // ES Modules export dynamically as module.default
            const route = module.default;

            const routeName = file.split('.')[0];
            const routePath = `/${routeName}`;

            app.use(routePath, route);

            // 📍 Extract endpoints cleanly before Express 5 wraps them
            if (route && route.stack) {
                route.stack.forEach((layer) => {
                    if (layer.route) {
                        const methods = Object.keys(layer.route.methods).map((m) => m.toUpperCase());
                        const subPath = layer.route.path === '/' ? '' : layer.route.path;

                        registeredEndpoints.push({
                            methods: methods,
                            path: `${routePath}${subPath}`
                        });
                    }
                });
            }

            console.log(`Loaded route: ${routePath} -> routes/${file}`);
        }
    }
}

await autoloadRoutes();

// 📍 Endpoint route
app.get('/routes', (req, res) => {

    // Catch /routes itself and /
    const allRoutes = [
        ...registeredEndpoints,
        { methods: ['GET'], path: '/routes' },
        { methods: ['GET'], path: '/' }
    ];

    res.json({
        total: allRoutes.length,
        endpoints: allRoutes
    });

});

import index from './routes/index.js';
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