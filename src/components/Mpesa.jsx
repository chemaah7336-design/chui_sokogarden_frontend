import axios from 'axios'
import React,{useState}from 'react'
import {useLocation} from 'react-router-dom'

const Mpesa = () => {
  const[loading,setLoading]=useState("")
  const[success,setSuccess]=useState("")
  const[error,setError]=useState("")

  const[phone,setPhone]=useState("")
// receiving the parsed data from getproducts
   const{product}=useLocation().state || {}
  //  function to send data to api
  const submit= async(e)=>{
    e.preventDefault()
    setLoading("please wait as we process payment")``
    try {
      const data=new FormData();
      data.append("phone",phone)
      data.append("amount",product.product_cost)
      const response=await axios.post("http://chemaah.alwaysdata.net/api/mpesa_payment",data)
   
    console.log("The response is",response);
      setLoading("")
      setSuccess(response.message)
    } catch (error) {
      setError(error.message)
    }

  }

  return (
    <div className='row justify-content-center'>
      <h1>Make payments-lipa na M-pesa</h1>
        <p className='text-success'>{product.product_name}</p>
        <p className='text-secondary'>{product.product_description}</p>
        <p className='text-info'>{product.product_cost}</p>



     <div className='col-md-6 card p-4 shadow'>
      <form action="">
            <p className='text-warning'>{loading}</p>
            <p className='text-success'>{success}</p>
            <p className='text-danger'>{error}</p> 
     <input type="tel" className='form-control' placeholder='Enter phone number starting with 254' value={phone} onChange={(e)=>setPhone(e.target.value)}/> <br /> <br />
       <input type="submit"  className='btn btn-primary w-100' value="Make Payments" />














      </form>

     </div>

    </div>
  )
}

export default Mpesa