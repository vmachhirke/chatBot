import mongoose, { Schema } from "mongoose";

const chatData = new Schema({
    userName:{
        type:String,
        required: [true, "Name is required"],
        maxlength: [20 , "Entre the valied name"],
        minlength: [3 , "name must be garatre than are equal to 3"]
        
    },
    msg:{
        type:String,
        trim:true,
       
    }
});
const Chat = mongoose.model("chats" ,chatData)
export default Chat;