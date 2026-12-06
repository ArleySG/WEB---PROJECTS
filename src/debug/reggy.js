
const fs = require('node:fs/promises');
const path = require('node:path');

// Log destination
const LOG_DIR = path.resolve(__dirname, '../../logs');
const LOG_FILE = path.join(LOG_DIR, 'debug.log');

// Prevent simultaneous writes from interfering
let writeQueue = Promise.resolve();

// Format log entry
function format(level, message, details) {

    const timestamp = new Date().toISOString();

    let content = String(message);

    if (details instanceof Error) {
        content += ` | ${details.stack || details.message}`;
    } else if (details !== undefined) {
        try {
            content += ` | ${JSON.stringify(details)}`;
        } catch {
            content += ' | [Unserializable details]';
        }
    }

    return `[${timestamp}] [${level}] ${content}\n`;
}

// Write to log file
function write(level, message, details) {

    const entry = format(level, message, details);

    writeQueue = writeQueue.then(async () => {

        await fs.mkdir(LOG_DIR, { recursive: true });

        await fs.appendFile(LOG_FILE, entry, 'utf8');

    }).catch(error => {

        // Only report logger failures to console
        console.error('[LOGGER FAILURE]', error.message);

    });

    return writeQueue;
}

// Public logging interface
const reggy = {

    info(message, details) {
        return write('INFO', message, details);
    },

    request(message, details) {
        return write('REQUEST', message, details);
    },

    warn(message, details) {
        return write('WARN', message, details);
    },

    error(message, details) {
        return write('ERROR', message, details);
    },

    debug(message, details) {
        return write('DEBUG', message, details);
    }

};

module.exports = reggy;
