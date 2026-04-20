// import mongoose from 'mongoose'


// export const connectDB = async () => {
//     const MONGODB_URI = '

//     await mongoose.connect(MONGODB_URI).then( () =>{
//         console.log('Database connected')
// })
// }

import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const MONGODB_URI = process.env.MONGO_URI;
    await mongoose.connect(MONGODB_URI);
    console.log("Database connected");

  } catch (error) {
    console.error("DB connection failed:", error.message);
    process.exit(1);
  }
};