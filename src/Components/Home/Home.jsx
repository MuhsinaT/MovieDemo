import React, { useEffect, useState } from 'react'
import './Home.css'
import { getMoview } from '../../Api/Api'
import { useNavigate } from 'react-router-dom'

function Home() {
    const [movies, setMovies] = useState([])
    const [search, setSearch] = useState("")
    const navigate = useNavigate()

    useEffect(() => {
        fetchMovie()

    }, [])

    const fetchMovie = async () => {
        try {
            const res = await getMoview();
            console.log(res.data)
            setMovies(res.data || [])
            console.log(res.data.Title);

        } catch (error) {

        }
    }


    return (
        <div className='home-wrapper'>

            <div className="input-search">
                <input type="text" placeholder='Search Here' onChange={(e) => setSearch(e.target.value)} />
            </div>
            <div className="home">
                {movies.map((movie,index) => (
                    <div className='movie-card' key={index}
                     onClick={() => navigate(`/details/${item.id}`)}
                     >
                        <h1>{movie.Title}</h1>
                        <p>{movie.Year}</p>
                    </div>
                ))
                }
            </div>

        </div>
    )
}

export default Home
