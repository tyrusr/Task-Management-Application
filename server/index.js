require('dotenv').config();

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const csurf = require('csurf');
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
const csrfProtection = csurf({ cookie: true });

//sends cookie in json, that is bad, just use cred true in the fetch request
app.get('/api/getCsrfToken', csrfProtection, (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});


app.get('/', (req, res) => {
  res.send('Server is running');
});

app.use('/api', csrfProtection, todoRoutes);

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});