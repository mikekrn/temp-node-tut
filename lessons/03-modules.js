// CommonJS, every file is module (by default)
// Modules - Encapsulated Code (only share minimum)
const names = require('./04-names');
const sayHi = require('./05-utils');
const data = require('./06-alternative-flavor');
const { items, singlePerson } = require('./06-alternative-flavor');

// this line executes the code in the 07-mind-grenade file
require('./07-mind-grenade');
console.log('-----------------');

sayHi('susan');
sayHi(names.john);
sayHi(names.peter);
console.log('-----------------');

console.log('data', data);
console.log('-----------------');
console.log('items', items);
console.log('-----------------');
console.log('singlePerson', singlePerson);
console.log('-----------------');
