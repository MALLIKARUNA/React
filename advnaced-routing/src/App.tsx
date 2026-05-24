import React from 'react'
import Navbar from './componets/Navbar'
import Footers from './componets/Footers'
import Home from './Pages/Home'
import { Route, Routes } from 'react-router-dom'
import About from './Pages/About'
import Project from './Pages/Project'
import NotFound from './Pages/notfound'
import Adaproject from './Pages/Adaproject'
import CourseDetail from './Pages/CourseDetail'
import Crouse from './Pages/Crouse'
const App = () => {
    return (
        <div className='h-screen bg-black text-white'>
            <Navbar />
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/about' element={<About />} />
                <Route path='/crouse' element={<Crouse />} />
                <Route path='/project' element={<Project />} />
                <Route path='/project/Adaproject' element={<Adaproject />} />
                <Route path='/crouse/:mallu' element={<CourseDetail />} />
                <Route path='*' element={<NotFound />} />
            </Routes>
            <Footers />


        </div>
    )
}

export default App