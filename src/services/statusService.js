
function getStatus() {

    return {
        application: 'Node Web Application',
        status: 'running',
        runtime: 'Node.js',
        timestamp: new Date().toISOString()
    };

}

module.exports = {
    getStatus
};
