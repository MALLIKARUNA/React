import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
    return (
        <div className='flex justify-between py-4 px-6 text-lg bg-cyan-900'>
            <h1 className='text-xl font-bold'>MALLIKARJUN ALYAL</h1>
            <div className='flex gap-5 '>
                <Link to="/">Home</Link>
                <Link to="/crouse">Crouse</Link>
                <Link to="/about">About</Link>
                <Link to="/project">Projects</Link>
            </div>
        </div>
    )
}

export default Navbar