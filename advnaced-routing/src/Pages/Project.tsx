import React from 'react'
import { Link, Outlet } from 'react-router-dom'
const Project = () => {
    return (
        <div>

            <Link to='/project/Adaproject' className='hover:underline hover:text-blue-300'>ADA PROJECT SECTION</Link>
            <Outlet />
        </div>
    )
}

export default Project