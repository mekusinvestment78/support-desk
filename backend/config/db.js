const mongoose = require('mongoose')

const connectDB = async()=>{
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log(`mongoDB connect: ${conn.connection.host}`.cyan.underline)
        // console.log('mongoDB connected')
    } catch (error) {
        console.log(`error: ${error.message}`.red.underline.bold)
    }
}

module.exports = connectDB