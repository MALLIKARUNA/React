import { useState } from 'react'
import Navbar from './Components/Navbar'
const App = () => {
  const [theme, setTheme] = useState('Light')
  return (
    <div >
      <h1>the them is {theme}</h1>
      <Navbar />
    </div>
  )
}

export default App