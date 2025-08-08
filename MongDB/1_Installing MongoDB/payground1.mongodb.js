

// Select the database to use.
use('SigmaDatabase');

// Insert a few documents into the courses collection.
db.getCollection('courses').insertMany([
  {
    "name": "java",
    "price": 20000,
    "instructor": "vishal"
  },
  {
    "name": "python",
    "price": 18000,
    "instructor": "rahul"
  },
  {
    "name": "javascript",
    "price": 15000,
    "instructor": "neha"
  },
  {
    "name": "react",
    "price": 22000,
    "instructor": "amit"
  },
  {
    "name": "nodejs",
    "price": 20000,
    "instructor": "priya"
  },
  {
    "name": "mongodb",
    "price": 17000,
    "instructor": "anil"
  },
  {
    "name": "expressjs",
    "price": 16000,
    "instructor": "suman"
  },
  {
    "name": "php",
    "price": 14000,
    "instructor": "rohit"
  },
  {
    "name": "mysql",
    "price": 13000,
    "instructor": "divya"
  },
  {
    "name": "html-css",
    "price": 12000,
    "instructor": "sunil"
  }
]
);


// Print a message to the output window.
console.log(`Done inserting Data`);
