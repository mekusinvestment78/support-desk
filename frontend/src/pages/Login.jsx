import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import {FaSignInAlt} from "react-icons/fa"
import {toast} from 'react-toastify'
import {useSelector, useDispatch} from 'react-redux'
import {login, reset} from '../features/auth/authSlice'
import Spinner from "../components/Spinner"


const Login = () => {

    const [formData, setFormData] = useState({
        email:'',
        password:''
        
    })

    const { email, password }= formData

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const {user, isSuccess, isError, isLoading, message} = useSelector(state => state.auth)
  
     useEffect(()=>{
    if(isError){
      toast.error(message)
    }
      
    //redirect if logged in
    if(isSuccess || user){
      navigate('/')
    }

    dispatch(reset())
  }, [isError, isSuccess, user, navigate, message, dispatch])

    const onChange = (e)=>{
   setFormData((Prev)=>({
     ...Prev, [e.target.name]:e.target.value
   }))
    }

    const onSubmit = (e)=>{
       e.preventDefault()
        
       const userData = {
                 email,
                 password
               }
               dispatch(login(userData))
       
    }
   if(isLoading){
    return <Spinner />
   }
  return (
    <>
      <section className="heading">
        <h1>
          <FaSignInAlt />Login
        </h1>
        <p>Please Login Here</p>
      </section>

      <section className="form">
         <form onSubmit={onSubmit}>
            <div className="form-group">
                

                <input 
                type="email" 
                id="email" 
                name="email" 
                value={email} 
                placeholder="Please Enter Your Email" 
                className="form-control" 
                onChange={onChange}
                />

                <input 
                type="password" 
                id="password" 
                name="password" 
                value={password} 
                placeholder="Please Enter Your Password" 
                className="form-control" 
                onChange={onChange}
                />

                
            </div>
            <div className="form-group">
                <button className="btn btn-block">Submit</button>
            </div>
         </form>
      </section>
    </>
  )
}

export default Login
