const express = require('express')
const app = express()
const port = 3000

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    let siteName = "Adidas"
    let searchText = "Search now"
    let arr = [ "heyy", 1, 54,]
  res.render("index", {siteName: siteName, searchText: searchText, arr})
})

app.get('/blog/:slug', (req, res) => {
    let blogTittle = "Adidas why and when ? "
    let blogContent = "It's a very good brand"
  res.render("blogpost", {blogTittle: blogTittle, blogContent: blogContent})
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

// ejs link
// https://github.com/mde/ejs/wiki/Using-EJS-with-Express