const mongoose = require ('mongoose')
const User = require('./userModel')

const ticketSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId, 
        required: true,
        ref: 'User'
    },
    product: {
        type: String,
        required: [true, "please select a product"],
        enum: ['iPhone', 'Macbook Pro', 'HP Elitebook', 'HP Probook']
    },
    description: {
        type: String,
        required: [true, "please describe the issue"]
    },
    status:{
        type: String,
        enum: ['new', 'open', 'closed'],
        default: 'new'
    }
},
{
    timestamps: true
}
)

const Ticket = mongoose.model('Ticket', ticketSchema)

module.exports = Ticket