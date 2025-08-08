const express = require('express')
const blog = require('./routes/blog')
const shop = require('./routes/shop')


const app = express()
const port = 3000


app.use(express.static('public'))
app.use('/blog', blog)
app.use('/shop', shop)


//this is get request
app.get('/', (req, res) => {

  console.log("Hey its a get request");

  res.send('Hello World25!')
})


//this post request
app.post('/', (req, res) => {

  console.log("Hey its a post request");

  res.send('Hello World post!')

})


// this is put request
app.put('/', (req, res) => {

  console.log("Hey this is a put request");

  res.send('Hello World put!')

})



app.get("/index", (req, res) => {

  console.log("Hey its index");

  res.sendFile('template/index.html', {root: __dirname})

})




app.get("/api", (req, res) => {

  res.json({a:1, b:2, c:3, d:4})

})



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
