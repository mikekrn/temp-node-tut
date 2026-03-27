const os = require('os');

// Info about the current user
const user = os.userInfo();
console.log('User', user);
console.log('-----------------');

// method return the system uptime in seconds
console.log(`This system uptime is ${os.uptime()} seconds`);
console.log('-----------------');

const currentOS = {
    name: os.type(),
    release: os.release(),
    totalMem: os.totalmem(),
    freeMen: os.freemem(),
};
console.log('CurrentOS', currentOS);
console.log('-----------------');
