import express from 'express';
import notesRouter from './routes/notesRoutes.js';
import connectDB from './config/db.js'
import dotenv from 'dotenv';
import rateLimiter from './middleware/rateLimiter.js'

dotenv.config();

const app = express();

connectDB();

app.use(express.json());
app.use((req, res, next) => {
    console.log(`We just got a new request: type = ${req.method}, url = ${req.url}`);
    next();
})

app.use(rateLimiter);

app.use("/api/notes", notesRouter);

app.listen(process.env.PORT, () => {
    console.log("Server started at PORT : 5001");
});