import { logsRequest as middlewareLogsRequest } from "./middlewares/logs.mjs";
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { tasksRouter } from "./routes/tasks.mjs";

const app = express()
const port = 3000

// Middlewares
app.use(middlewareLogsRequest)
// Middleware to parse JSON and URL-encoded datax
app.use(express.json())
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173", // alamat frontend React
    credentials: true
}))
// Middleware to parse URL-encoded data with extended options
app.use(express.urlencoded({ extended: true }))

// Routes
app.use("/tasks", tasksRouter);

app.listen(port, () => {
    console.log(`App listening on port ${port}`)
})