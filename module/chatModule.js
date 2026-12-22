import mongoose, { Schema } from "mongoose";

// ek message ka design
const messageSchema = new Schema(
    {
        role: { type: String, enum: ["user", "model"], required: true },
        parts: [{ _id: false, text: { type: String, required: true } }]
    },
    { _id: false }
);

// ek user ki poori chat ka design
const chatData = new Schema({
    userName: {
        type: String,
        required: [true, "Name is required"],
        minlength: [3, "Name must be at least 3 characters"],
        maxlength: [20, "Name must be at most 20 characters"],
        unique: true
    },
    history: { type: [messageSchema], default: [] }
});

const Chat = mongoose.model("chats", chatData);
export default Chat;