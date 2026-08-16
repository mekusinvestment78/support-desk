import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import {FaUser} from "react-icons/fa"
import {toast} from 'react-toastify'
import {useSelector, useDispatch} from 'react-redux'
import {register, reset} from '../features/auth/authSlice'
import Spinner from "../components/Spinner"

const Register = () => {

    const [formData, setFormData] = useState({
        name:'',
        email:'',
        password:'',
        password2:''
    })

    const {name, email, password, password2}= formData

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

       if(password !== password2){
        toast.error('Password Mismatch')
       }else{
        const userData = {
          name,
          email,
          password
        }
        dispatch(register(userData))
       }
    }
   if(isLoading){
    return <Spinner />
   }
  return (
    <>
      <section className="heading">
        <h1>
          <FaUser />Register 
        </h1>
        <p>Please create an account</p>
      </section>

      <section className="form">
         <form onSubmit={onSubmit}>
            <div className="form-group">
                <input 
                type="text" 
                id="name" 
                name="name" 
                value={name} 
                placeholder="Please Enter Your Name" 
                className="form-control" 
                onChange={onChange}
                />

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

                <input 
                type="password" 
                id="password2" 
                name="password2" 
                value={password2} 
                placeholder="Please Confirm Your Password" 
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

export default Register
