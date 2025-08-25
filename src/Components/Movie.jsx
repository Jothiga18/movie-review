import React, { useState } from 'react'
import MovieCard from './MovieCard'
import { useEffect} from 'react'
import axios from 'axios'


function Movie({watchList, handleAddtoWatchList,handleRemovefromWatchList}) {

const[movies,setMovies] = useState([])

const[page,setPage] = useState(1)


const handleFront = ()=>{
  setPage(page+1)
}

const handleBack = ()=>{
  if(page==1){
    setPage(1)
  }
  else{
    setPage(page-1)
  }
}

useEffect(()=>{
  axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=548922a655c69eba3b5aae8098468998&language=en-US&page=${page}`).then(function(res){
    setMovies(res.data.results)
    console.log(res.data.results)
  })
},[page])


  return (
    <>
        <div className = "text-4xl m-2">
            <h3 className = "text-center font-medium">Trending Movies</h3>
        </div>
        <div className = "flex justify-evenly flex-wrap">
            {movies.map((movieObj)=>{
              return <MovieCard movieObj = {movieObj} poster_path = {movieObj.poster_path} title = {movieObj.original_title} handleAddtoWatchList={handleAddtoWatchList} handleRemovefromWatchList={handleRemovefromWatchList} watchList = {watchList}/>
            })}
      
        </div>
        <div className = "bg-black/50 font-light h-10 m-5 flex justify-center gap-3">
            <div onClick = {handleBack}><i className="fa-solid fa-arrow-left mt-3"></i></div>
            <p className="mt-2">{page}</p>
            <div onClick = {handleFront}><i className="fa-solid fa-arrow-right mt-3"></i></div>
        </div>
    </>
  )
}

export default Movie
