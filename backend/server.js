const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let messages = [];

app.post("/contact",(req,res)=>{
  messages.push(req.body);
  res.send("Saved");
});

app.get("/messages",(req,res)=>{
  res.json(messages);
});

app.listen(5000,()=>console.log("Server running"));
