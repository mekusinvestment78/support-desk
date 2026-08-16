const asyncHandler = require('express-async-handler')
const User = require('../model/userModel')
const Note = require('../model/noteModel')
const Ticket = require('../model/ticketModel')

// get note for the tickets
// access is private
// GET/api/tickets/:id/notes
 const getNotes = asyncHandler(async(req, res)=>{
     // getting user using jwt id
     const user = await User.findById(req.user.id)
     if(!user){
        res.status(401)
        throw new Error("user not found");
        
     }

     const ticket = await Ticket.findById(req.params.id)


      if(ticket.user.toString() !==req.user.id){
        res.status(401)
        throw new Error("user not authorized");
        
      }

      const notes = await Note.find({ticket: req.params.id})
           res.status(200).json(notes)

          
   })



   // create note for the tickets
// access is private
// POST/api/tickets/:id/notes
 const addNote = asyncHandler(async(req, res)=>{
     // getting user using jwt id
     const user = await User.findById(req.user.id)
     if(!user){
        res.status(401)
        throw new Error("user not found");
        
     }

     const ticket = await Ticket.findById(req.params.id)


      if(ticket.user.toString() !==req.user.id){
        res.status(401)
        throw new Error("user not authorized");
        
      }

      const note = await Note.create({
        user: req.user.id,
        text: req.body.text,
        isStaff: false,
        ticket: req.params.id
      })
           res.status(200).json(note)

          
   })

   module.exports = {
     getNotes,
     addNote,
   }