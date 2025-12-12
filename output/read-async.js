const fs = require("fs");

console.log("start");
fs.readFile("./data/dairy.txt", "utf-8", (error,data)=>{
    if(error){
        console.error("Error heapend :",error.message);
    }else{
        console.log("file content:");
        console.log(data);
    }
})

console.log("this runs immediately -no blocking");