const express = require('express')
const app=express()
const cors=require('cors')
const PORT = process.env.PORT ||5000
app.use(cors())
app.use(express.json())


const mongoose = require('mongoose');
require('dotenv').config();

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

  const authRoutes=require('./routes/authroutes')
  const labelRoutes=require('./routes/labelroutes')
  const listRoutes=require('./routes/listroutes')
  const subtasksRoutes=require('./routes/subtasksroutes')
  const todoRoutes=require('./routes/todoroutes')
const errorHandler = require('./middlewares/errorhandler')
app.use('/api/auth',authRoutes)
app.use('/api/labels',labelRoutes)
app.use('/api/lists',listRoutes)
app.use('/api/subtasks',subtasksRoutes)
app.use('/api/todos',todoRoutes)
app.use(errorHandler)

app.get('/',(req,res)=>{
    res.send("API is running")
})
app.listen(PORT,()=>{
    console.log(`server running on http://localhost:${PORT}`)
})