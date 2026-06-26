import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [color, setColor] = useState("white")

  // <div className="flex flex wrap justigy-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
  return (
    // first div represent full screen 
    // 2nd div represent a capsule like where button is stored. 
    // 3rd div where the butoon already stored.
    <>
        <div className="w-full h-screen duration-200"
    style={{backgroundColor: color}}// its always put it in the double braces . as i have call a function there color from the above hook.
    >
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2 "> 
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-blue-200 px-3 py-2 rounded-3xl">
          <button
          onClick={() => setColor("red")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor: "red"}}
          >Red</button>
          <button
          onClick={() => setColor("green")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor: "green"}}
          >Green</button>
          <button
          onClick={() => setColor("#bfdbfe")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor: "#2c517e"}}
          >Blue</button>
           <button
          onClick={() => setColor("Black")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor: "black"}}
          >Black</button>
          </div>
        </div>
      </div>
   
    </>
  )
}

export default App
