import { useContext, useRef } from "react";
import "./login.css"
import { Link } from "react-router-dom"
import {context} from "../../context/context"
import axios from "axios"

export default function Login() {

  const userRef = useRef();
  const passwordRef = useRef();
  const { dispatch, isFetching}= useContext(context);

const handleSubmit = async (e)=>{
  e.preventDefault();
  dispatch({type:"LOGIN_START"})
try{
  const res = await axios.post("http://localhost:3000/api/auth/login",{
username:userRef.current.value,
password:passwordRef.current.value,
  })
  dispatch({type:"LOGIN_SUCCESS",payload:res.data})
  
 
} catch(err){
 dispatch({type:"LOGIN_FAILURE"})

}
}


  return (
    <div className='login'>
       

        
       
      <form  className="login-form" onSubmit={handleSubmit}>
      <span className="login-title">
            Login
        </span>
        <label >Username</label>
        <input
         type="text"
          placeholder="enter your Username"
          ref={userRef}
          />
        <label >Password</label>
        <input
         type="password" 
         placeholder="enter your password"
         ref={passwordRef}
         />
     <button className="login-button" type="submit" disabled={isFetching}>LOGIN</button>
     <button className="login-register-button">
       <Link className="link" to="/register" >REGISTER</Link>
       </button>
      </form>
    
    
    </div>
  )
}
