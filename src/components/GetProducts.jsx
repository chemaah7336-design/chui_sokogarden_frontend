 import React from 'react'
import {useState,useEffect}from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

const GetProducts = () => {

  // initialize your hook
  const[loading,setLoading]=useState("")
  const[error,setError]=useState("")
  const[products,setProducts]=useState([])
  const navigate=useNavigate()
  // a variqable to store our images
  const img_url="http://chemaah.alwaysdata.net/static/images/"
// a function to fetch  products to our api
const fetchProducts=async()=>{
  setLoading("please wait as we retrive your products")
  try{
// calling your api
const response=await axios.get("http://chemaah.alwaysdata.net/api/getproductdetails")
setProducts(response.data)
console.log("The response is",response)
setLoading("")


} catch (error){
  setLoading("")
  setError(error.message)
}


}
// end of the fetch function where we call our useEffect
useEffect(()=>{
  fetchProducts()
},[])



  return (
    <div className='row'>
       
          <h1>Available Products</h1>
          <p className='text-warning'>{loading}</p>
          <p className='text-danger'>{error}</p>




{/* binding/ mapping through the products */}
{products.map((product)=>(

          <div className='col-md-3 justify-content-center'>
            <div className='card shadow mt-3'>
              <img src={img_url+product.product_photo} alt="pizza"className='product_img' />
              <div className='card-body'>

                <h3 className='text-primary'>{product.product_name}</h3>
                <p className='text-success'>{product.product_name}</p>\
                <p className='text-warning'>{product.product_description}</p>
                <br />
                <input type="button" value='Purchase Now'className='btn btn-success w-100'onClick={()=>navigate("/mpesa",{state:{product}})} />

              </div>

            </div>
         


        </div>
))}          

    </div>
  )
}

export default GetProducts