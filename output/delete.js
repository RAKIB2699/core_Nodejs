const { error } = require("console");
const fs = require("fs");

fs.writeFileSync("./output/temp1.txt","file content");
console.log("file created");

if(fs.existsSync("./output/temp1.txt")){
    console.log("file exit");

    fs.unlinkSync("./output/temp1.txt");
    console.log("file deleted");
}

try{
    fs.unlinkSync("./output/temp1.txt")
}catch(error){
    console.log("ERROR :",error.messege);
}


fs.writeFile("./output/temp2.txt","Another file",(err)=>{
    if(err) return console.error(error.messege);

    console.log("Another file created");

    fs.unlink("./output/temp2.txt",(err)=>{
        if(err){
            console.error(error.messege);
        }else{
            console.log("temp2 deleted");
        }
    })


})