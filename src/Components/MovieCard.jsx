import React from 'react'

function MovieCard({movieObj ,watchList, poster_path,title ,handleAddtoWatchList,handleRemovefromWatchList}) {

const imageUrl = `https://image.tmdb.org/t/p/w500${poster_path}`;

function doesContain(movieObj){
    for(let i = 0;i<watchList.length;i++){
      if(watchList[i].id==movieObj.id){
        return true
      }
    }
    return false
}

  return (
    <div className = "flex flex-col items-end relative bg-cover bg-center h-[40vh] w-[200px] m-2 rounded-xl transform transition duration-300 hover:scale-110"
     style = {{ backgroundImage: `url(${imageUrl})` }}>
      {doesContain(movieObj)?
      <div className = "bottom-0 left-0 text-white text-xl m-1 mr-3 mt-3" onClick = {()=>(handleRemovefromWatchList(movieObj))}>&#x274C;</div>:
      <div className = "bottom-0 left-0 text-white text-4xl m-1 mr-2" onClick = {()=>(handleAddtoWatchList(movieObj))}>&#43;</div>}
      <div className = "bottom-0 absolute w-full bg-black/70 text-white text-center p-2 rounded-b-xl">
          <h3 className = "text-sm font-semibold">{title}</h3>
      </div>
    </div>
  )
}

export default MovieCard