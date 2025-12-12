const fs = require("fs");

fs.writeFileSync("./output/app.log","Application Started\n");
console.log("file created");

const logEntry1 = `\n ${new Date().toISOString()} user login\n`;
fs.appendFileSync("./output/app.log",logEntry1);

const logEntry2 = `${new Date().toISOString()} data fatch`;
fs.appendFileSync("./output/app.log",logEntry2);
console.log("task completed");
