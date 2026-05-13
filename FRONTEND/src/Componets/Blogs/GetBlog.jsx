
import { useEffect } from 'react'
import { useState } from 'react'
import { getdata } from '../../Api/api'

const GetBlog = () => {

    const [data, setdata]= useState([])



    useEffect(()=>{
  const fetchdata = async()=>{
    const res= await getdata()
    setdata(res.data)
   
    
  }
  fetchdata()
    },[])
  return (
    <div>
    <h1>get</h1>
      {
        data.map((e,index)=>(
            < div key={index}>
               <h1>{e.title}</h1>
            <p>{e.description}</p>
            <h3>{e.author}</h3>
            </div>
         
        ))
      }
    </div>
  )
}

export default GetBlog







