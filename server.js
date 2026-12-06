
const http = require('node:http');

const config = require('./src/config/app');

const router = require('./src/routes');

const logger = require('./src/middleware/logger');
const staticFiles = require('./src/middleware/staticFiles');
const reggy = require('./src/debug/reggy');

const server = http.createServer(async (req, res) => {

    // 1. Log request
    logger(req, res);

    try {

        // 2. Check application routes
        const handled = await router(req, res);

        if (handled) return;

        // 3. Check static files
        const staticHandled = await staticFiles(req, res);

        if (staticHandled) return;

        // 4. Not found
        res.writeHead(404, {
            'Content-Type': 'text/plain'
        });

        res.end('404 - Resource not found');

    } catch (error) {

        console.error(error);

        if (!res.headersSent) {
            res.writeHead(500, {
                'Content-Type': 'text/plain'
            });
        }

        if (!res.writableEnded) {
            res.end('500 - Internal Server Error');
        }

    }

});

server.listen(config.PORT, config.HOST, () => {

    console.log('--------------------------------');
    console.log(config.APP_NAME);
    console.log(`Server: http://${config.HOST}:${config.PORT}`);
    console.log('--------------------------------');
    reggy.info('Node Web Application started', {
        host: config.HOST,
        port: config.PORT
    });

});
