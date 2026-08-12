const express = require("express")
const path = require("path");
const mongoose = require("mongoose")

const app = express()

const port = 3000;

app.use(express.json());

app.use(express.static(path.join(__dirname,"../frontend/static")))

mongoose.connect("mongodb://127.0.0.1:27017/contactDb")
        .then(()=>{
            console.log("DataBase Connected")
        })
        .catch((error)=>{
            console.log("Mongo Db Error");
        })

const contactSchema = new mongoose.Schema({
    name:String,
    email:String,
    subject:String,
    message:String
})

const Contact = mongoose.model("Contact",contactSchema)

app.get('/api/contacts',(req,res)=>{
    res.send("Hello World")
})

app.post("/api/contact",async (req,res)=>{
    try{
        const contact = new Contact(req.body);
        await contact.save()
        res.status(201).json({
        message:"Form Submitted Successfully"
    })
}
    catch(error){
        res.status(400).json({
        message:error.message
        })
    }
})


app.listen(port,()=>{
  console.log(`http://localhost:${port}`);
  
})