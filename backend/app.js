const express = require('express');
const connectDB = require('./config/db.js');
require('dotenv').config();

/* Require all the routes here */
const cors = require('cors');
const authRouter = require('./routes/authRoutes.js');
const cookieParser = require('cookie-parser');

connectDB();
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173", 
    credentials: true
}))

/* Use all the routes here */
app.use('/api/auth', authRouter);

app.get("/", (req, res)=>{
    res.json({ message: "hello User" });
});

app.listen(3000, ()=>{
    console.log(`Server is running on port 3000`);
})