const express = require('express');
const dotenv = require('dotenv').config();
const PORT = process.env.PORT
const colors = require('colors')
const cors = require('cors')


const connectDB = require('./config/db')
const {errorHandler} = require('./middleware/errorMiddleware')

const app = express()
connectDB()

app.use(cors())
app.use(express.json());
app.use(express.urlencoded({extended: false}))



app.listen(PORT, ()=> console.log(`server is running on port ${PORT}`))

app.get('/', (req, res)=>{
    res.send("welcome to backend API")
})

app.use('/api/users', require('./routes/userRoutes'))
app.use('/api/tickets', require('./routes/ticketRoutes'))

app.use( errorHandler )