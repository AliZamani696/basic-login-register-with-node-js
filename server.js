const express = require("express");
const mongoose = require("mongoose");
const app = express();

mongoose.connect("mongodb://localhost:27017/auth_app")
.then(()=>console.log("mongodb connected"))
.catch(err=>console.error(err));




const router = require("./routes/auth");
app.use("/",router);

const port = 8080;
app.listen(port,()=>{
        console.log(`http://localhost${8080}`)
});
