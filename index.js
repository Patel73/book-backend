// const express = require('express');
// const dotenv = require('dotenv');
// const app = express();
// const mongoose = require('mongoose');
// dotenv.config();
// // const port = 3000;

// const PORT = process.env.PORT || 4000;
// const port = PORT;
// const URI = process.env.MongoDBURL 

// // mongodb connect

// try {
//     mongoose.connect(URI, {
//         useNewUrlParser: true,
//         useUnifiedTopology: true
//     });
//     console.log("MongoDB connected successfully");
// } catch (error) {
//     console.error("Error connecting to MongoDB:", error);
// }


// app.get('/', (req, res) => {
//     res.send("HELLO 1 rvf ");

// });


// app.listen(port,()=>{
//     console.log(`server is running on port ${port}`)
// })


import bookRouter from './route/book_route.js';
import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import userRouter from './route/user_route.js'
import contactRouter from './route/contact_route.js'



dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 4000;
const URL = process.env.MongoDBURL;

// const connectDB = async () => {
//   try {
//     await mongoose.connect(URL);
//     console.log('MongoDB connected successfully');
//   } catch (error) {
//     console.error('Error connecting to MongoDB:', error.message);
//     process.exit(1);
//   }
// };


async function connectToMongoDB() {
try {
await mongoose.connect(process.env.MONGO_URI, {
useNewUrlParser: true,
useUnifiedTopology: true
});
isConnected = true;
console.log('Connected to MongoDB');
} catch (error) {
console.error('Error connecting to MongoDB:', error);
};

}

app.use((req, res, next) => {
if (!isConnected) {
connectToMongoDB();
}
next();
});

app.get('/', (req, res) => {
  res.send('HELLO 1 rvf');
});
app.use('/book', bookRouter);

app.use('/user', userRouter )
app.use('/contact', contactRouter );

// app.listen(PORT, () => {
//   console.log(`server is running on port ${PORT}`);
// });

module.exports = app;
