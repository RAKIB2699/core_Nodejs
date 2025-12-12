const path = require("path");

console.log("File info :");
console.log("File Name :",__filename);
console.log("Directory Name :",__dirname);

console.log("\n","-".repeat(50),"\n");

const filePath = "/rakib/document/nextlevel.pdf";

console.log("Analyzing path :",filePath);
console.log("Directory :",path.dirname(filePath));
console.log("Path name :",path.basename(filePath));
console.log("Extension :",path.extname(filePath));
console.log("File :",path.basename(filePath,path.extname(filePath)));

console.log("\n","-".repeat(50),"\n");
const parsed = path.parse(filePath);
console.log("Parsed :\n",parsed);
console.log("\n","-".repeat(50),"\n");
console.log("formated path",path.format(parsed));
