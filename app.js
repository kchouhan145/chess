const express = require('express');
const app = express();
const PORT = 3000;


app.get("/",(req,res)=>{
    res.send("Welcome to the chess.");
});

app.listen(PORT,()=>{
    console.log(`Server is listening at ${PORT}`);
});