import React, { useEffect, useState } from 'react'
import Nav from './Components/Nav'
import Home from './Components/Home'
import Watchlist from './Components/Watchlist'
import { BrowserRouter , Routes , Route} from 'react-router-dom'

function App() {

let [watchList,setWatchList] = useState([])

const handleAddtoWatchList = (movieObj)=>{
  let newWatchList = [...watchList,movieObj]
  localStorage.setItem("moviesApp",JSON.stringify(newWatchList))
  setWatchList(newWatchList)
  console.log(newWatchList)
}

const handleRemovefromWatchList = (movieObj)=>{
  let filteredWatchList = watchList.filter((movie)=>{
    return movie.id != movieObj.id
  })
  setWatchList(filteredWatchList)
}

useEffect(()=>{
  let movieslocal = localStorage.getItem("moviesApp")
  if(!movieslocal){
    return
  }
  setWatchList(JSON.parse(movieslocal))
},[])

  return (
    <BrowserRouter>
       <Nav />
       <Routes>
         <Route path = "/" element = {<Home watchList = {watchList} handleAddtoWatchList={handleAddtoWatchList} handleRemovefromWatchList = {handleRemovefromWatchList}/>}></Route>
         <Route path = "/watchlist" element = {<Watchlist watchList = {watchList} setWatchList = {setWatchList} handleRemovefromWatchList = {handleRemovefromWatchList}/>}></Route>
       </Routes>
    </BrowserRouter>
  )
}

export default App