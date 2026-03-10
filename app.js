const express =require("express")
const app= express()

app.get("/",(req,res)=>{
    res.send("i'm root")
})
app.listen(8080,()=>{
    console.log("server is listening")
})
