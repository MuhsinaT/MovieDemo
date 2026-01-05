import React, { useEffect } from 'react'
import './Details.css'
import { useParams } from 'react-router-dom'
import {movieDetails} from '../../Api/Api'

function Details() {

    const {id}=useParams()

    useEffect(()=>{
        fetchDetails()

    },[])

    const fetchDetails=async()=>{
        try {
            const res=await movieDetails(id);
            console.log(res);
            
        } catch (error) {
            
        }
    }

  return (
    <div>
      
    </div>
  )
}

export default Details
