import React from 'react'
import './App.css'
const App = () => {

  // function Mouseenter() {
  //   console.log("mouse is enterd sir")
  // }
  return (
    <div>
      {/* <h1>hello i am learning the function today</h1>
      {/* <button onMouseEnter={Mouseenter} onDoubleClick={Btn}>change user</button> */}
      {/* <button onClick={function () {
        console.log("button is there click here  hello")
      }
      }>click here</button> */}
      {/* <button onClick={function () {
        console.log("submit yours record")
      }
      }>submit</button> */ }
      {/* <input onClick={function () {
        console.log("hello i am learing the function in reacjs")
      }} type="text" placeholder='enter your name in captial letter' /> */}
      {/* <input onChange={function (elem) {
        console.log(elem.target.value)
        // elem.target it show the partiuclar object and value mens it increse value one by one
      }} type="text" placeholder='enter name in small leter' /> */}
      {/* <input onClick={function (elem) {
        console.log(elem.target)
      }
      } type="text" placeholder='enter address' /> */}
      {/* <div onMouseMove={function () {
        console.log("finaly mouselistners is done")
      }
      } className='box'>

      </div> */}
      <div onWheel={function () {
        console.log("page is sitll scrolling")
        // use the onwheel insted of on scroll
      }
      }>
        <div className="page1"></div>
        <div className="page2"></div>
        <div className="page3"></div>
      </div>
    </div>
  )
}

export default App 