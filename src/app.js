//Importing server from node modules
const express = require("express");

// Express in Variable to use
const app = express(); 

// Request Handler
app.use('/get',(req,res)=>{
    res.send('Hello from  get api')
})

app.use('/list',(req,res)=>{
    res.send('Hello from List')
})

//Port to run Server
app.listen(3000, ()=>{
    console.log('Server is Successfully Listening on port 3000...')
});