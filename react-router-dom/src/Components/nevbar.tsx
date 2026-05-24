import React from 'react'
import { Link } from 'react-router-dom'
// we should be use link 
const nevbar = () => {
  return (
    <div>
    <Link to="/">Home</Link>
    <Link to="/about">About</Link>
    <Link to="/contact">Contact</Link>
      
    </div>
  )
}

export default nevbar
