require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cors = require('cors');
const app = express();

//app.use(express.json());

const PORT = 5000;
const mongoDB = "mongodb://localhost:27017/Mydb";

mongoose.connect(mongoDB, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log('Connected to MongoDB');
})
.catch((err) => {
    console.error(`Error connecting to MongoDB: ${err}`)
})

app.use(cors());
app.use(express.json());

let testList = [1,2,3,4];
const myObject = {"apple": 1};


app.get('/', (req, res) => {
  res.send('Server is running');
});

app.post('/api/data', (req, res) => {
    res.json(testList);
});

app.post('/api/updateList', (req, res) => {
    console.log('yes it submit');
    res.json(req.body.task);
});
//make a app.post to submit new item

//make app post to move item from todo to done

//make some sample items to confirm the back end is working properly before allowing the user to add items



/*
app.get('/api/data', (req,res) => {
    const receivedData = req.body;
    console.log('Received data:', receivedData);
    res.json({message: 'Data from back end'});
});
*/


app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});