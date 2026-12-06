
const statusService = require('../services/statusService');

async function status(req, res) {

    const result = statusService.getStatus();

    res.writeHead(200, {
        'Content-Type': 'application/json'
    });

    res.end(JSON.stringify(result));

}

module.exports = {
    status
};
