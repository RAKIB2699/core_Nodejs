const time = new Date().getHours();

let greeting;

if(time < 12){
    greeting = "goodmorning"
}else if(time < 18){
    greeting = "good Afternoon"
}else{
    greeting = "good night"
}

let name = "Rakib";

console.log(`${greeting} ${name} your are wellcome`);