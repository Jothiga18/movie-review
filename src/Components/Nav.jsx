import React from 'react'
import { Link } from 'react-router-dom'

function Nav() {
  return (
    <div>
        <nav className = "border border-black/10 flex gap-4">
            <Link to = "/"><i className="fa-solid fa-clapperboard text-blue-500 text-6xl p-2"></i></Link>
            <Link to = "/" className = "text-3xl text-blue-400 mt-4">Movies</Link>
            <Link to = "/watchlist" className = "text-3xl text-blue-400 mt-4">WatchList</Link>
        </nav>
    </div>
  )
}

export default Nav