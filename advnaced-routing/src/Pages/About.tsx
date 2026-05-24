import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
    const nav = useNavigate()
    function btnclicked() {
        nav("/")
    }
    return (
        <div>
            <button onClick={btnclicked} className='bg-emerald-800 px-5 py-2 rounded m-2 cursor-pointer '>back to home page</button>
            <h1>this is about section</h1>
        </div>
    )
}

export default About