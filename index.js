const express = require('express')
const dbConnection = require('./database/dbConnection')
const app = express()
const route = require('./route')
const port = 3000
require('dotenv').config()

app.get('/', (req, res) => {
  res.send('Hello World! good to go with commonjs module system')
})

dbConnection();
app.use(route)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
