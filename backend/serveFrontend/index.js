const express = require("express");
const path = require("path");

const app = express();

const PORT = 9000;

app.use(express.static(path.join(__dirname,"../../frontend")));

app.listen(PORT,"0.0.0.0",()=>{console.log("server started")});