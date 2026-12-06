
const fs = require('node:fs/promises');
const path = require('node:path');

const config = require('../config/app');

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2'
};

async function staticFiles(req, res) {

    if (req.method !== 'GET' && req.method !== 'HEAD') {
        return false;
    }

    let pathname;

    try {
        pathname = decodeURIComponent(
            new URL(req.url, 'http://localhost').pathname
        );
    } catch {
        res.writeHead(400);
        res.end('400 - Invalid URL');
        return true;
    }

    if (pathname === '/') return false;

    const root = path.resolve(config.PUBLIC_DIR);
    const file = path.resolve(root, '.' + pathname);

    // Prevent access outside public/
    const relative = path.relative(root, file);

    if (
        relative.startsWith('..') ||
        path.isAbsolute(relative)
    ) {
        res.writeHead(403);
        res.end('403 - Forbidden');
        return true;
    }

    try {

        const data = await fs.readFile(file);

        const ext = path.extname(file).toLowerCase();

        res.writeHead(200, {
            'Content-Type':
                MIME_TYPES[ext] || 'application/octet-stream'
        });

        res.end(req.method === 'HEAD' ? undefined : data);

        return true;

    } catch (error) {

        if (error.code === 'ENOENT' || error.code === 'EISDIR') {
            return false;
        }

        console.error(error);

        res.writeHead(500);
        res.end('500 - Internal Server Error');

        return true;
    }
}

module.exports = staticFiles;
