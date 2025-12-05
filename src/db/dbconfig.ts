import mongoose from "mongoose";

let isConnected = false;

export async function connectDb() {
    if(isConnected) return;
    try {
        const connect = await mongoose.connect(process.env.MONGO_URI as string);
        const connection  = mongoose.connection;
        connection.on("connected", () => {
            console.log("Connected to Database")
        })
        isConnected = mongoose.connection.readyState === 1;

    } catch (error: any) {
        console.log(`Error connecting to the Database: ${error.message}`)
    }
}