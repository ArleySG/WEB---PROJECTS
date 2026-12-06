
const reggy = require('../debug/reggy');

function logger(req, res) {

    reggy.request(`${req.method} ${req.url}`, {
        ip: req.socket.remoteAddress
    });

}

module.exports = logger;
