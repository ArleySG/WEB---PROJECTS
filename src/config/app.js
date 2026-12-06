const path = require('node:path');

const APP_CONFIG = {
    HOST: 'localhost',
    PORT: 3000,

    PUBLIC_DIR: path.resolve(__dirname, '../../public'),

    APP_NAME: 'Node Web Application'
};

module.exports = APP_CONFIG;