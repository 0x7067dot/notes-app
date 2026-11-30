import express from 'express';
import notesRouter from './routes/notesRoutes.js';
import connectDB from './config/db.js'
import dotenv from 'dotenv';

dotenv.config();

const app = express();

connectDB();

app.use(express.json());

app.use("/api/notes", notesRouter);

app.listen(process.env.PORT, () => {
    console.log("Server started at PORT : 5001");
});