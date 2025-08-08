const express = require('express')
const app = express()
const port = 3000
const blog = require('./routes/blog')
const fs = require("fs")

// app.use(express.static("public"))

app.use('/blog', blog)


// middleware 1  logger for our application
app.use((req, res, next ) => {
    console.log(req.headers);
    req.vishal = "I am vishal";
    fs.appendFileSync("log.text",`${Date.now()} is a ${req.method}\n` )
  console.log(`${Date.now()} is a ${req.method}`)
//   res.send("Hacked by midleware 1")
  next()
})

// middleware 2
app.use((req, res, next ) => {
  console.log('m2')
  req.vishal = "i am vishal bhai"
  next()
})


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/about', (req, res) => {
  res.send('Hello ABout US !' +  req.vishal)
})

app.get('/contact', (req, res) => {
  res.send('Hello Contact Me !')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
