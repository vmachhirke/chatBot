import express, { json } from "express"
import mainLLM from "./config/llm.js";
import Chat from "./module/chatModule.js";
import 'dotenv/config';
import main from "./config/db.js";

const app = express();
app.use(express.json())

app.post("/chat", async(req , res)=>{
    try{
        const {msg , userName} = req.body;
        let userNameData = await Chat.findOne({userName}).lean()
        if(!userNameData){
            userNameData = (await Chat.create({userName})).toObject()
        }

        const userMassage = { role: "user", parts: [{ text: msg }] }
        const ans = await mainLLM([...(userNameData.history || []).slice(-20), userMassage]);
        // const ans = await mainLLM([...(userMassage.history || []).slice(-20), userMassage]);
        // const ans = await mainLLM([...(userData.history || []).slice(-20), userMsg]);
        const modelMsg = { role: "model", parts: [{ text: ans }] };
        await Chat.updateOne(
                { userName },
                { $push: { history: { $each: [userMassage, modelMsg] } } }
            );
        res.send(ans)

    }catch(err){
        console.log(err)
    }
    
})

 const initializeConnection = async ()=>{
        try{
    
            await Promise.all([main()])
            console.log("DB connected")

            app.listen(process.env.PORT , ()=>{
            console.log("port is connected")
            })  
    }catch(err){
        console.log("Error"+ err);
    }
}
initializeConnection()
