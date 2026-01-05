const express = require('express');
const connectDB = require('./config/db')
const cors = require('cors')
const router = require('./routes/taskRoutes.js')
const app = express();

app.use(express.json());
app.use(cors())
//connect to DB
connectDB()

app.use('/api/tasks',router) 
 
app.listen('5000',()=>{
    console.log('Server is running')
})