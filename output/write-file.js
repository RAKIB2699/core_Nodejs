const { error } = require("console");
const fs = require("fs");

const content1 = "This is a content \n node js is awesome";

try{
    fs.writeFileSync("./output/test-sync.text",content1)
    console.log("writen file sync");
}catch(error){
    console.error(error.message);
}


const content2 = " This is content2 \n also awesome";


    fs.writeFile("./output/test-async.txt",content2,(error)=>{
        if(error){
            console.error(error.message);
        }else{
            console.log("file write asynchronasly");
        }
    });
