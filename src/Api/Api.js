import axios from "axios"

const BASE_URL="http://www.omdbapi.com/?i=tt3896198&apikey=f4a27925"
const Api_key=import.meta.env.VITE_API_KEY

export const getMoview=async()=>{
    try {
     const res= await axios.get(BASE_URL
       
    )
        return res
        
    } catch (error) {
        console.log(error)
        
    }
}

export const movieDetails=async(id)=>{
    try {
        const res=await axios.get(`${BASE_URL}/${id}`)
        return res
        
    } catch (error) {
        
    }
}