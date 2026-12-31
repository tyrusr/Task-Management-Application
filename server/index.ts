import express from "express";
import type { Request, Response } from "express";
import cors from 'cors';
import cookieParser from "cookie-parser";
import todoRoutes from './routes/todoRoutes.js';
import security from './routes/security.js'
import connectDB from './config/db.js';

const app = express();

const PORT: number = 5000;

await connectDB();

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

app.get('/', (req: Request, res: Response) => {
  res.send('Server is running');
});

app.use('/api', todoRoutes);
app.use('/api', security);

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});