const mongoose = require ('mongoose')
const User = require('./userModel')

// define schema for a note document
const noteSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId, 
        required: true,
        ref: 'User'
    },
    ticket: {
        type: mongoose.Schema.Types.ObjectId, 
        required: true,
        ref: 'Ticket'
    },
    text: {
        type: String,
        required: [true, "please add some text"]
    },
    isStaff: {
        type: Boolean,
        required: false
    },
    staffId:{
        type: String
    }
},
{
    timestamps: true
}
)

// create a model base on the schema
const Note = mongoose.model('Note', noteSchema)

module.exports = Note