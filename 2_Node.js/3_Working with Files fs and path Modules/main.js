const fs = require("fs")

// console.log(fs);


console.log("starting")
// fs.writeFileSync("vishal.txt", "Vishal is a good boy");




fs.writeFile("vishal2.txt", "vishal is smart boy", ()=>{
    console.log("Done"); //callback hell

    fs.readFile("vishal2.txt", (error, data)=>{
        console.log(error, data.toString());
        
    })
    
})

fs.appendFile("vishal2.txt", "vishalcoder", (e, d)=>{
    console.log(d);
    
})

console.log("ending")

