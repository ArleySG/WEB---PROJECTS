
const pageController = require('../controllers/pageController');
const statusController = require('../controllers/statusController');

async function router(req, res) {

    const method = req.method;
    const url = new URL(req.url, 'http://localhost');
    const pathname = url.pathname;

    // Main page
    if (method === 'GET' && pathname === '/') {
        await pageController.index(req, res);
        return true;
    }

    // API status
    if (method === 'GET' && pathname === '/api/status') {
        await statusController.status(req, res);
        return true;
    }

    return false;
}

module.exports = router;
