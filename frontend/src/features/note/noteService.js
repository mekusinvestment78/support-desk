import axios from 'axios'

const API_URL = process.env.REACT_APP_API_URL
    ? `${process.env.REACT_APP_API_URL}/tickets/`
    : '/api/tickets/'


const getNotes = async(id, token) =>{
const config = {
    headers: {
        Authorization: `Bearer ${token}`,
    }
}

const response = await axios.get(API_URL + id + '/notes', config)
return response.data
}



const createNote = async(noteText, id, token) =>{
const config = {
    headers: {
        Authorization: `Bearer ${token}`,
    }
}

const response = await axios.post(API_URL + id + '/notes', {
    text: noteText
}, config)
return response.data
}


const noteService = {
    getNotes,
    createNote,
}

export default noteService