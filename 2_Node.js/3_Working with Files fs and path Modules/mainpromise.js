import fs from "fs/promises"

let a = await fs.readFile("vishal.txt")

let b = await fs.appendFile("vishal.txt", "/n/n/n/n/nThis is amazing promise")

console.log(a.toString(), b);
