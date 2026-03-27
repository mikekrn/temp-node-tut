// Remeber that 'exports' is an object into the 'module
// Here we are just adding properties to tha 'export' object

module.exports.items = ['item1', 'item2'];
const person = {
    name: 'bob',
};

module.exports.singlePerson = person;
