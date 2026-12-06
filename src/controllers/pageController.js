
const pageService = require('../services/pageService');

async function index(req, res) {

    await pageService.sendIndex(res);

}

module.exports = {
    index
};
