const { error } = require("console");
const fs = require("fs");

console.log("start");

try {
    const data = fs.readFileSync("./data/dairy.txt", "utf-8");
    console.log(data);
} catch {
    console.error(error.message);
}
console.log("end");

