import dotenv from "dotenv";
dotenv.config();

import express from 'express'
import studentRoutes from "./routes/studentRoutes.js";

const app= express()
const PORT = 3000

//importing the db connection 
import {connectDB} from './config/db.js'

//calling the connectDB ftn for DB connection
await connectDB()

//adding the global middleware to parse json data
app.use(express.json())

// //importing the schemna 
// import {Student} from './model/student.js'

//test route
app.get('/' , (req,res)=>{
    console.log("hi kids")
    res.send("Simple get connection")
})

//using the router 
app.use("/students", studentRoutes);

app.listen(PORT , ()=>{
    console.log(`Server is running at http://localhost:${PORT}`)
})