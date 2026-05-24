// import React, { useState } from 'react'
// import { useEffect } from 'react'

// const App = () => {
// const[num,setNum]=useState(0)
// const[nums,setNums]=useState(10)
//   useEffect(function()
// {
//   console.log("i am learning the today useEffect concepts")
// },[num,nums])
// // [] depends on the empty array it will run only one time when the component is mounted
//  function Update()
//  {
//   setNum(num+1)
 
//  }
//  function Update1()
//  {
//    setNums(nums+1)
//  }
//   return (
//     <div>
//       <h1>{num}</h1>
//       <h1>{nums}</h1>
//       <button onClick={Update}>click</button>
//       <button onClick={Update1}>dobble click</button>
//     </div>
//   )
// }

// export default App
import React, { useEffect, useState } from 'react'

const App = () => {
const [num2,setNum]=useState(0)
const[num3,setNum3]=useState(10)
useEffect(function(){
  console.log("guys lets the learn the useEffect hook")
},[num2,num3])
  return (
    <div>
      <h1>{num2}</h1>
      <h3>{num3}</h3>
      <button onClick={()=>setNum(num2+1)}>click</button>
      <button onClick={()=>setNum3(num3+1)}>dobble click</button>
    </div>
    
  )
}

export default App
