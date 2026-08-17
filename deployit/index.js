// console.log("Hello this is backend");
require('dotenv').config()
const express = require('express')
const app = express()
const port = 3002

app.get('/',(req,res)=>{
    res.send('Hello World')
})

app.get('/check',(req,res)=>{
    res.send('<h1>Oye Backend agaya oye</h1>')
})

app.listen(process.env.PORT,()=>{
    console.log(`Example app listening on port ${process.env.PORT}`)
})