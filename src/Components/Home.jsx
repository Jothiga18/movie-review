import React from 'react'
import Banner from './Banner'
import Movie from './Movie'


function Home({handleAddtoWatchList ,handleRemovefromWatchList,watchList}) {
  return (
    <div>
      <Banner />
      <Movie watchList = {watchList} handleAddtoWatchList={handleAddtoWatchList} handleRemovefromWatchList = {handleRemovefromWatchList}/>
    </div>
  )
}

export default Home