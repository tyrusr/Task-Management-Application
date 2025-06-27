//connection to db goes here
const mongoose = require('mongoose');

const mongoDB = "mongodb://localhost:27017/Mydb";

async function connectDB() {
    try {
        await mongoose.connect(mongoDB);
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error(`Error connecting to MongoDB: ${err}`);
    }
}

module.exports = connectDB;