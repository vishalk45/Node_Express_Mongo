// const { createServer } = require('node:http');

// import http from "http"

// const hostname = '127.0.0.1';
// const port = 3000;

// const server = createServer((req, res) => {
//   res.statusCode = 200;
//   res.setHeader('Content-Type', 'text/html');
//   res.end('<h1>Hello World</h1>');  
// });

// server.listen(port, hostname, () => {
//   console.log(`Server running at http://${hostname}:${port}/`);
// });



// named export:
// import {a, b, c, d} from "./mymodule.js"
// console.log(a, b, c, d);




// export default: 1st tarika :

// import obj from "./mymodule.js"
// console.log(obj);


// 2nd way:
// import obj from './mymodule.js';  
// console.log(obj);



// require:
const a = require("./exportmodule.js");
console.log(a, __dirname, __filename);

