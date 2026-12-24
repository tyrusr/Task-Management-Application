import mongoose from "mongoose";

const mongoDB = "mongodb://127.0.0.1:27017/Mydb";

//connects to mongodb
export default async function connectDB() {
    try {
        await mongoose.connect(mongoDB);
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error(`Error connecting to MongoDB: ${err}`);
    }
}