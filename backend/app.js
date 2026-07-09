const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");
dotenv.config();
const connectDB = require("./config/db");
connectDB();
const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const authverify =require(process.env.ROOT_PATH + "/middleware/authMiddleware")
const userRoutes =require(process.env.ROOT_PATH + "/routes/userRoutes")
const authRoutes =require(process.env.ROOT_PATH + "/routes/authRoutes")

app.use("/api/auth", authRoutes);
app.use("/api",authverify,userRoutes);

module.exports = app;









