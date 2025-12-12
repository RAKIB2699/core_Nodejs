const os = require("os");

console.log("OS Type:", os.type());
console.log("Platform:", os.platform());
console.log("Architecture:", os.arch());
console.log("CPU Info:", os.cpus());
console.log("Free Memory:", os.freemem());
console.log("Total Memory:", os.totalmem());
console.log("Home Directory:", os.homedir());
console.log("Uptime:", os.uptime());
console.log("Hostname:", os.hostname());
console.log("Network Interfaces:", os.networkInterfaces());
