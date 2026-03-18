import axios from 'axios'
import React,{useState} from 'react'
import {data, Link, useNavigate} from 'react-router-dom'



const SignIn = () => {
// initialize hooks 
    const[email,setEmail]=useState("")
    const[Password,setPassword]=useState("")
// initialize other hooks like loading , success , error
    const[loading,setLoading]=useState("")
    const[success,setSuccess]=useState("")
    const[error,setError]=useState("")

    const navigate = useNavigate();

// function to send data
    const submit=async(e)=>{
      e.preventDefault()
      setLoading("please wait..........")
// adding try and catch
     try {
      
     const data=new FormData()

     data.append("email",email)
     data.append("password",Password)
    
    //  calling the api

    const response=await 
    axios.post("http://mitchel.alwaysdata.net/api/signin",data)  
    setLoading("")
    // check if the responce has user item
     if (response.data.user){
      // if user is Found,store user details in localstorage
      localStorage.setItem("user",JSON.stringify(response.data.user));
      setSuccess(response.data.message);
// redirect to /getproduct component
setTimeout(()=>{

     navigate("/");},2000)
}
      else{
        // user not found,show error message
        setError(response.data.message)
}
// reset your form
    setEmail("")
    setPassword("")

    
    } catch (error) {
      setLoading("")
      setError(error.message)
      
     }
    }
     

  return (
    <div className='row justify-content-center m-top-3'>
        <div className='card shadow col-md-6'>
          <h1>Sign In</h1>
          <form action="" onSubmit={submit}>
             <p className='text-warning'>{loading}</p>
             <p className='text-success'>{success}</p>
             <p className='text-danger'>{error}</p>


         <input type="email"placeholder='Enter your Email' className='form-control' required value={email} onChange={(e)=>setEmail(e.target.value)}/><br />
         <br />
         
        
        <input type="password"placeholder='Enter your Password' className='form-control' required value={Password} onChange={(e)=>setPassword(e.target.value)}/>
        <br /><br />
        
        <input type="submit" value="sign in"className="w-100 form-control text-white bg-success"/>

        <p>Dont have an account?<Link to='/SignUp'>sign Up</Link></p>

















































          </form>


        </div>
    </div>
  )
}

export default SignIn