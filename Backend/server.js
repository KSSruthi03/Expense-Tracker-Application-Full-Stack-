import express from 'express';
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import ExpTracker from './router/routes.js';




dotenv.config();

const app = express();

app.use(express.json());

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

const port = process.env.PORT || 2000;



//Database Connection
const db = mongoose.connect(process.env.MONGO_URL + process.env.DB_NAME);
db.then(() => {
    console.log("Connected to MOngodb");
}).catch((err) => {
    console.log("Error connecting to MongoDB:", err)
});


app.use('/api', ExpTracker);


app.listen(port, () =>{
    console.log(`Server is running on port http://localhost:${port}`)
})