import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)
//   // they are just for telling that it will works for put the data in the other function whetr object and array 
//   let myObj = {
//     username: "Aayush",
//     age: 21
//  }

// if i ahve to use theses i can use it as username={myobj}
  // let newArr = [1, 2, 3]

  return (
    <>
      <h1 className='bg-green-400 text-black p-4 rounded-xl mb-4'>Tailwind test</h1>
      <Card username="cac" btnText="click me"/>     

      <Card username="rupa" />
    </>
  )
}

export default App