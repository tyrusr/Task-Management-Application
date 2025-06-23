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

const todoItem = require('./models/todo');

let testList = [1,2,3,4];
const myObject = {"apple": 1};


app.get('/', (req, res) => {
  res.send('Server is running');
});

app.post('/api/data', (req, res) => {
    async function getAllItems() {
        try{
            const allItems = await todoItem.find({});
            console.log('All items:', allItems);
            if (allItems.length === 0) {
                res.json([]);
            } else {
                res.json(allItems);
            }
        } catch (err) {
            console.error('Error fetching items:', err);
            throw err;
        }
    }
    getAllItems();
    
    //res.json(testList);
});

app.post('/api/updateList', async (req, res) => {
    try {
        const { task } = req.body;
        const newitem = new todoItem({
            task: task,
        })

        const savedItem = await newitem.save();
        res.status(201).json(savedItem);
    } catch (err) {
        console.log('Error updating list:', err);
        res.status(500).json({ message: 'Failed to add item' });
    }
});

app.post('/api/movetodone', async (req, res) => {
    const { _id } = req.body;
    console.log(_id);
    try {
        await todoItem.findByIdAndUpdate(_id, {done: true});
        res.json({ success: true });
    } catch (err) {
        console.log('Error changing task to done:', err);
        res.status(500).json({ message: 'Failed to change task from todo to done'})
    }
})

app.post('/api/deletetask', async (req, res) => {
    const { _id } = req.body;
    console.log('delete task ran')
    try {
        await todoItem.findByIdAndDelete(_id);
        res.json({ success: true });
    } catch (err) {
        console.log('Error deleting task:', err);
        res.status(500).json({ message: 'Failed to delete item'})
    }
})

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