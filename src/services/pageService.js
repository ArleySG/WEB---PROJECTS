
const fs = require('node:fs/promises');
const path = require('node:path');

const config = require('../config/app');

async function sendIndex(res) {

    const file = path.join(config.PUBLIC_DIR, 'index.html');

    try {

        const html = await fs.readFile(file);

        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8'
        });

        res.end(html);

    } catch (error) {

        console.error(error);

        res.writeHead(500, {
            'Content-Type': 'text/plain'
        });

        res.end('500 - Internal Server Error');

    }

}

module.exports = {
    sendIndex
};
