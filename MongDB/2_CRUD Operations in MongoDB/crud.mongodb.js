use("crudDb")

// create operators
db.createCollection("courses")

// db.courses.insertOne({
//     name: "Vishal web dev free courses",
//     price: 0,
//     assigment: 12,
//     projects: 45
// })

// db.courses.insertMany(
//     [
//   {
//     "name": "React Beginner Bootcamp",
//     "price": 0,
//     "assigment": 10,
//     "projects": 25
//   },
//   {
//     "name": "Full Stack Web Development",
//     "price": 0,
//     "assigment": 15,
//     "projects": 30
//   },
//   {
//     "name": "Node.js Practical Course",
//     "price": 0,
//     "assigment": 8,
//     "projects": 20
//   },
//   {
//     "name": "Frontend Projects with HTML/CSS",
//     "price": 0,
//     "assigment": 5,
//     "projects": 15
//   },
//   {
//     "name": "JavaScript in Depth",
//     "price": 0,
//     "assigment": 12,
//     "projects": 18
//   },
//   {
//     "name": "Tailwind CSS Mastery",
//     "price": 0,
//     "assigment": 6,
//     "projects": 10
//   },
//   {
//     "name": "Git and GitHub for Developers",
//     "price": 0,
//     "assigment": 4,
//     "projects": 5
//   },
//   {
//     "name": "Bootstrap 5 Crash Course",
//     "price": 0,
//     "assigment": 7,
//     "projects": 8
//   },
//   {
//     "name": "MongoDB Beginner Tutorial",
//     "price": 0,
//     "assigment": 10,
//     "projects": 12
//   },
//   {
//     "name": "Portfolio Website Building Guide",
//     "price": 0,
//     "assigment": 3,
//     "projects": 1
//   }
// ]

// )

//READ

// let a = db.courses.find({price:0})
// console.log(a.toArray());


// let b = db.courses.findOne({price:0})
// console.log(b);


// UPDATE
// db.courses.updateOne({price: 0}, {$set:{price: 100}})

// db.courses.updateMany({price: 0}, {$set:{price: 1000}})


// DELETE
// db.courses.deleteOne({price: 100})

 db.courses.deleteMany({price: 1000})

//  https://www.mongodb.com/docs/manual/reference/operator/query/