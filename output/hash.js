const crypto = require("crypto");

const md5Hash = crypto.createHash("md5").update("password123").digest("hex");
console.log("Input hashed :password123");
console.log("Output hashed :",md5Hash);

const sha256Hash = crypto.createHash("sha256").update("password123").digest("hex");
console.log("Input hashed :password123");
console.log("Output hashed :",sha256Hash);

const sha512Hash = crypto.createHash("sha512").update("password123").digest("hex");
console.log("Input hashed :password123");
console.log("Output hashed :",sha512Hash);