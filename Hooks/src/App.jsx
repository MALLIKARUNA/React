import React, { useState } from 'react'
import './App.css'
// const App = () => {


//   const [first, setfirst] = useState(20)
//   const [username, setusername] = useState("mallikarjun alyal")

//   function changenum() {
//     setfirst(20)
//     setusername("jayashree")
//   }
//   return (
//     <div>
//       <h1>hello i am {username} <span>and</span> my age is{first}</h1>
//       <button onClick={changenum}>click here</button>
//     </div>
//   )
// }

// export default App'

// const App = () => {
//   const [st, setst] = useState("THIS IS MY PRESONAL INFORMATION")
//   const [name, setName] = useState("MALLIKARJUN ALYAL")

//   const [age, setAge] = useState(6)
//   const [hobies, sethobies] = useState("cricket,listesing the songs, watching the movies,spending time with family,")
//   const [edu, setedu] = useState("sslc in 2022,puc in 2024")
//   function changed() {
//     setst("THIS IS UPADTED INFORMATIONS")
//     setName("MALLIKARJUN ALYAL")
//     setAge(20)
//     sethobies("i am inserted in coding and tech,i love playing the cricket")
//     setedu("sslc in 2022,puc in 2024,still runing the engineering dgree")


//   }

//   return (
//     <div>
//       <h1>{st}</h1>
//       <h1> my name is {name}</h1> <br />
//       <h1>i am {age} old</h1><br />
//       <h1>my childwood hobbays are:{hobies}</h1><br />
//       <h1> education  :{edu}</h1><br />
//       <button className='btn' onClick={changed}>update version is there plz checkout</button><br />

//     </div>
//   )
// }

// export default App


// const App = () => {
//   const [increase, setIncrease] = useState(0)

//   function change() {
//     setIncrease(increase + 1)
//   }
//   function unchange() {
//     setIncrease(increase - 1)
//   }

//   return (
//     <div>
//       <h1 className='clr'>{increase}</h1>
//       <button className='in' onClick={change}>increase</button>
//       <button className='de' onClick={unchange}>decrease</button>
//     </div>
//   )
// }

// export default App


// const App = () => {
//   const [first, setfirst] = useState({ users: 'mallikarjun', age: 20 })
//   function change() {
//     //  we will use the destrture
//     const newfirst = { ...first }
//     newfirst.users = 'ningraj'
//     newfirst.age = 22
//     console.log(newfirst)
//     setfirst(newfirst)
//   }
//   return (
//     <div>
//       <h1>i am {first.users}and i am {first.age} old</h1>
//       <button onClick={change}>click here</button>
//     </div>
//   )
// }

// export default App


// const App = () => {
//   const [first, setfirst] = useState({ users: "mallikarjun alyal", age: 20, usn: '3br24cs083', cgpa: 8.5 })
//   const obj = () => {
//     const newfirst = { ...first }
//     newfirst.users = 'MALLIKARJUN ALYAL'
//     newfirst.age = 21
//     newfirst.usn = '3BR24CS083'
//     newfirst.cgpa = 9.2
//     setfirst(newfirst)
//   }
//   return (
//     <div>
//       <h1>hello guys i am{first.users} i am {first.age} old my usn is{first.usn} and the collage cgpa is{first.cgpa}</h1>
//       <button onClick={obj}>here update version is there plz checkout</button>
//     </div>
//   )
// }

// export default App


// const App = () => {
//   const [first, setfirst] = useState([10, 20, 30, 40, 50])
//   function cha() {
//     const newfirst = [...first]
//     newfirst.push(90)
//     setfirst(newfirst)
//   }
//   return (
//     <div>
//       <h1>{first}</h1>
//       <button onClick={cha}>click</button>
//     </div>
//   )
// }

// export default App



// const App = () => {
//     const [first, setfirst] = useState([10, 20, 30, 40])
//     function change() {
//         const newfirst = [...first]
//         newfirst.push(50)
//         setfirst(newfirst)
//     }
//     return (
//         <div>
//             <h1>{first}</h1>
//             <button onClick={change}>CLICK HERE TO ADD</button>
//         </div>
//     )
// }

// export default App



const App = () => {
    return (
        <div>
            <form >
                <input type="text" placeholder='enter the name' />
                <button>submit</button>
            </form>
        </div>
    )
}

export default App