import React from 'react'
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import BackButton from '../components/BackButton'
import { FaPlus } from 'react-icons/fa'
import Modal from 'react-modal'
import NoteItem from '../components/NoteItem'
import { useSelector, useDispatch } from 'react-redux'
import { getTicket, reset, closeTicket } from '../features/ticket/ticketSlice'
import { getNotes, createNote, reset as noteReset } from '../features/note/noteSlice'
import Spinner from '../components/Spinner'
import { toast } from 'react-toastify'



const customStyle = {
    content: {
        width: '600px',
        top: '50%',
        left: '50%',
        right: 'auto',
        bottom: 'auto',
        marginRight: '-50',
        transform: 'translate(-50%, -50%)',
        position: 'relative'
    },
}

Modal.setAppElement('#root')

const Ticket = () => {
    const[modalIsOpen, setModalIsOpen] = useState(false)
    const[noteText, setNoteText] = useState('')

    const {ticket, isError, isLoading, isSuccess, message} = useSelector((state)=>state.tickets)
    const {notes, isLoading: noteIsLoading} = useSelector((state)=>state.notes)

    const dispatch = useDispatch()
    const params = useParams()
    const {id} = useParams()
    const navigate = useNavigate()

    useEffect(()=>{
        if(isError){
            toast.error(message)
        }

        dispatch(getTicket(id))
        dispatch(getNotes(id))

        // eslint-disable-next-line
    }, [isError, id, message])

    // close tickets
    const onTicketClose = () =>{
        dispatch(closeTicket(id))
        toast.success('Ticket Closed')
        navigate('/tickets')
    }

if(isError){
    return <h3>something went wrong</h3>
}

if(isLoading || noteIsLoading){
    return <Spinner />
}


const openModal = () => setModalIsOpen(true)

const closeModal = () => setModalIsOpen(false)
    
// submit note
const onNoteSubmit = (e) =>{
  e.preventDefault()

  dispatch(createNote({noteText, id}))
  closeModal()
  setNoteText('')
//   console.log("note submitted")
}

  return (
   <>
   <div className="ticket-page">
    <header className="ticket-header">
        <BackButton url='/tickets' />
        <h2>
            Ticket Id: {ticket._id}
            <span className={`status status-${ticket.status}`}>{ticket.status}</span>
        </h2>
        <h3>Date Submitted: {new Date(ticket.createdAt).toLocaleString('en-US')}</h3>
        <h3>Product: {ticket.product}</h3>
        
        <hr />
        <div className="ticket-desc">
            <h3>Description of issue:</h3>
            <p>{ticket.description}</p>
        </div>
        <h2>Notes</h2>
    </header>
      
      {ticket.status !=='closed' && (
        <button onClick={openModal} className="btn"> <FaPlus /> Add Note</button>
      )}

      <Modal
      isOpen={modalIsOpen}
      onRequestClose={closeModal}
      style={customStyle}
      contentLabel='Add Note'
      >
        <h2>Add Note</h2>
        <button className="btn-close" onClick={closeModal}>x</button>

        <form onSubmit={onNoteSubmit}>
            <div className="form-group">
                <textarea 
                name="noteText" 
                id="noteText" 
                className='form-control'
                placeholder='note Text'
                value={noteText}
                onChange={(e)=>setNoteText(e.target.value)}
                ></textarea>
            </div>
            <div className="form-group">
                <button className="btn" type='submit'>Submit</button>
            </div>
        </form>
      </Modal>

      {
        notes.map((note)=>(
            <NoteItem key={note._id} note={note} />
        ))
      }

    {ticket.status !== 'closed' && (
        <button onClick={onTicketClose} className="btn btn-block btn-danger">Close Ticket</button>
    )}
   </div>
   </>
  )
}

export default Ticket
