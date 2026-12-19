const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const app = express();
const todoRoutes = require('./routes/todoRoutes');

const PORT = 5000;
const connectDB = require('./config/db');
connectDB();

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res) => {
  res.send('Server is running');
});

app.use('/api', todoRoutes);

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});