const asyncHandler = require('express-async-handler')
const User = require('../model/userModel')
const Ticket = require('../model/ticketModel')

// get user ticket
// access is private
// /api/tickets
 const getTickets = asyncHandler(async(req, res)=>{
     // getting user using jwt id
     const user = await User.findById(req.user.id)
     if(!user){
        res.status(401)
        throw new Error("user not found");
        
     }

     const tickets = await Ticket.find({user: req.user.id})
           res.status(200).json(tickets)
   })


  // create user ticket
// access is private
// /api/tickets
   const createTicket = asyncHandler(async(req, res)=>{
    const {product, description} = req.body

    if(!product || !description){
        res.status(400)
        throw new Error("please add a product and description");
        
    }

    const user = await User.findById(req.user.id)
     if(!user){
        res.status(401)
        throw new Error("user not found")
     }

     const ticket = await Ticket.create({
        product,
        description,
        user: req.user.id,
        status: 'new'
     })
           res.status(201).json({message: 'ticket created successfully', ticket})
   })


   //@desc get user ticket
   //@route GET api/tickets/:id
   //@access private
   const getTicket = asyncHandler(async(req, res)=>{
     // getting user using jwt id
     const user = await User.findById(req.user.id)
     if(!user){
        res.status(401)
        throw new Error("user not found");
        
     }

     const ticket = await Ticket.findById(req.params.id)
           res.status(200).json(ticket)

           if(!ticket){
            res.status(404)
            throw new Error("Ticket not found");
            
           }

           if(ticket.user.toString() !== req.user.id){
            res.status(401)
            throw new Error("Not Authorized");
            
           }
   })


    //@desc delete ticket
   //@route GET api/tickets/:id
   //@access private
   const deleteTicket = asyncHandler(async(req, res)=>{
     // getting user using jwt id
     const user = await User.findById(req.user.id)
     if(!user){
        res.status(401)
        throw new Error("user not found");
        
     }

     const ticket = await Ticket.findById(req.params.id)

           if(!ticket){
            res.status(404)
            throw new Error("Ticket not found");
            
           }

         //   await ticket.remove()

         const deletetedTicket = await Ticket.findByIdAndDelete(req.params.id)
           res.status(200).json({message: 'ticket deleted successfully'})
   })


    //@desc update ticket
   //@route PUT api/tickets/:id
   //@access private
   const updateTicket = asyncHandler(async(req, res)=>{
     // getting user using jwt id
     const user = await User.findById(req.user.id)
     if(!user){
        res.status(401)
        throw new Error("user not found");
        
     }

     const ticket = await Ticket.findById(req.params.id)

           if(!ticket){
            res.status(404)
            throw new Error("Ticket not found");
            
           }

           
           if(ticket.user.toString() !== req.user.id){
            res.status(401)
            throw new Error("Not Authorized");
            
           }

          const updatedTicket = await Ticket.findByIdAndUpdate(req.params.id, req.body, {new: true})
           res.status(200).json({message: 'ticket updated successfully', updatedTicket})
   })

   module.exports = {
    getTickets,
    getTicket,
    createTicket,
    deleteTicket,
    updateTicket
   }