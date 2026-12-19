import dns from 'dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);
import mongoose from "mongoose";

async function main() {
    await mongoose.connect(process.env.DATABASE_CONECTION_KEY)
}
export default main;