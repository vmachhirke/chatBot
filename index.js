import express, { json } from "express"
import main from "./config/llm.js";
import 'dotenv/config';

const app = express();
app.use(express.json())

app.post("/chat", async(req , res)=>{
    const {msg , userName} = req.body;
    if(userName){
        
    }
    const ans = await main(msg)
    res.send(ans)
})


app.listen(process.env.PORT, ()=>{
    console.log("prot is listen 3000")
})