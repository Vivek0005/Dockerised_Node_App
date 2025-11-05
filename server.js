const express=require("express");

const app =express();

app.use(express.json());

app.get('/',(req,res)=>{
	res.send("HELLO WORLDDDD!!!");
})

app.listen(6000,()=>{
	console.log("Running server on port 6000");
})
