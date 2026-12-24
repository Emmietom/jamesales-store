const fs = require('fs');
const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.question('What is your name? ', (answer) => {
    console.log(`Hello, ${answer}!`);
   

fs.writeFileSync('user-log.txt', answer);
 console.log('Your information has been saved!');
    rl.close();

});
    // console.log(os.platform())

// const totalMemory = os.totalmem() / (1024 ** 3);
// const freeMemory = os.freemem() / (1024 ** 3);





// console.log("Hostname: ", os.hostname())
// console.log("CPU count: ", os.cpus().length)
// console.log("Free memory: ", os.freemem())
// console.log("Total memory: ", os.totalmem())

// const os = require('os');
// fs.appendFileSync('user-log.txt', const systemInfo = `
// Platform: ${os.platform()}
// Hostname: ${os.hostname()}
// CPU Count: ${os.cpus().length}
// ` );








