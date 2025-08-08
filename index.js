const express = require('express')
const PORT=1705;

     const app = express();
     app.use(express.json()) //parse json

     app.get("/welcome",(req,res)=>{
        res.json({message:`welcome,${req.query.name}`,status:200})

     })

     app.listen(PORT,()=>{
     console.log(`sucess,running in http://localhost:${PORT}`)

     })





