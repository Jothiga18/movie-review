import React, { useEffect, useState } from 'react'

import genreids from '../Utility/Genre'

function Watchlist({watchList,setWatchList,handleRemovefromWatchList}) {

 const [search,setSearch] = useState('')
 const [genre,setGenre] = useState(['All Genres'])
 const [currGenre,setCurrgenre] = useState('All Genres')

 function handleSearch(e){
   setSearch(e.target.value)
 }

 let handleFilter = (genre)=>{
  setCurrgenre(genre)
 }

 let sortIncrease = () =>{
  let increase = watchList.sort((movieA,movieB)=>{
    return movieA.vote_average - movieB.vote_average
  })
  setWatchList([...increase])
 }

  let sortDecrease = () =>{
  let decrease = watchList.sort((movieA,movieB)=>{
    return movieB.vote_average - movieA.vote_average
  })
  setWatchList([...decrease])
 }

 useEffect(()=>{
  let temp = watchList.map((movieObj)=>{
    return genreids[movieObj.genre_ids[0]]
  })
  temp = new Set(temp)
  setGenre(['All Genres',...temp])
 },[watchList])

  return (
    <div>
      <div className = "flex flex-col justify-center m-10 items-center gap-5">
          <div className = "flex justify-center flex-wrap">
            {genre.map((genre)=>{
              return <div onClick = {()=>handleFilter(genre)} className = {currGenre==genre?"p-3 bg-blue-400 text-center rounded-xl m-2" : "p-3 bg-gray-300 text-center rounded-xl m-2"}>{genre}</div>
            })}
          </div>
          <div>
            <input onChange = {handleSearch} type="text" placeholder='Search for movies' className = "bg-gray-300 p-2"/>
          </div>
          <div></div>
      </div>
      <div className = "overflow-hidden border border-gray-200 m-8">
        <table className = "w-full text-center text-gray-500">
          <thead className="border-b-1">
            <tr> 
                <th>Name</th>
                <th>
                  <div className = "flex gap-2 justify-center">
                    <i className="fa-solid fa-arrow-up mt-1" onClick = {sortDecrease}></i>
                    <p>Rating</p>
                    <i className="fa-solid fa-arrow-down mt-1" onClick = {sortIncrease}></i>
                  </div>
                </th>
                <th>Popularity</th>
                <th>Genre</th>
            </tr>
          </thead>
          <tbody>
            {watchList.filter((movieObj)=>{
              if(currGenre=='All Genres'){
                return true
              }
              else{
                return genreids[movieObj.genre_ids[0]]==currGenre;
              }
            }).filter((movieObj)=>{
              return movieObj.title.toLowerCase().includes(search.toLocaleLowerCase())
            }).map((movieObj)=>{
              return <tr className = "border-b-1">
              <td className = "flex items-center py-3 px-3">
                <img src = {`https://image.tmdb.org/t/p/original${movieObj.poster_path}`}
                className = "h-[100px] w-[100px] mr-5"/>
                <p className = "text-lg font-semibold ml-5">{movieObj.title}</p>
              </td>
              <td>{movieObj.vote_average}</td>
              <td>{movieObj.popularity}</td>
              <td>{genreids[movieObj.genre_ids[0]]}</td>
              <td className = "text-red-400" onClick = {()=>handleRemovefromWatchList(movieObj)}>Delete</td>
            </tr>
            })}
            
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Watchlist