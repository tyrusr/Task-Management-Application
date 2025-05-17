require('dotenv').config();

const express = require('express');
const path = require('path');
const cors = require('cors');
const app = express();

//app.use(express.json());

const PORT = 5000;

app.use(cors());
app.use(express.json());

let testList = [1,2,3,4];
const myObject = {"apple": 1};

/*
app.post('/api/data', (req,res) => {
    const receivedData = req.body;
    console.log('Received data:', receivedData);
    res.json({message: 'Data from back end'});
});
*/

app.get('/api/data', (req,res) => {
    const receivedData = req.body;
    console.log('Received data:', receivedData);
    res.json({message: 'Data from back end'});
});


app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});