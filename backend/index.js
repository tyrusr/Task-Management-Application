require('dotenv').config();

const express = require('express');
const cors = require('cors');
const app = express();
const todoRoutes = require('./routes/todoRoutes');

const PORT = 5000;
const connectDB = require('./config/db');
connectDB();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Server is running');
});

app.use('/api', todoRoutes);

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});