import React from 'react'
// localStorage.setItem(keyof,value)
// localStorage.getItem(key)
// localStorage.removeItem(key)
// json string 
// json pars
const App = () => {
  // const age = localStorage.getItem('age')
  // const user = localStorage.getItem('user')
  // localStorage.removeItem('age')
  // localStorage.removeItem('user')
  // console.log(age, user)


  const users = {
    name: 'mallikarjun alyal',
    age: 20,
    village: 'kodaganur'

  }
  console.log(users)
  return (
    <div>
      <h1>hello mallikarjun alyal</h1>
    </div>
  )
}

export default App