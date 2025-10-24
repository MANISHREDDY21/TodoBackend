import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connect } from "mongoose";
import connectDB from "./config/db";


dotenv.config();
connectdb();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 8001;

app.get("/", (req, res) => {
    res.send("Api is running...");
});

app.listen(PORT, () => {
    console.log("Server is running on port ${PORT}");
});