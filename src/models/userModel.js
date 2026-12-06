const users = [
    {
        id: 1,
        name: 'John',
        email: 'john@example.com'
    }
];

function getAll() {
    return users;
}

function getById(id) {
    return users.find(user => user.id === id);
}

module.exports = {
    getAll,
    getById
};