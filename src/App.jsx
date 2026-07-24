import React, { useState } from 'react'
import { FaPlus } from "react-icons/fa";
import { FaMinus } from "react-icons/fa6";
const App = () => {
  const [count,setCount] = useState(0);
  const handleIncrement = () =>{
    setCount(count+1);
  }
  const handleDecrement = () =>{
    setCount(count-1);
  }
  return (
    <>
    <div className="flex items-center justify-center h-screen flex-col border-b-blue-900">
      <div className="w-[20%] h-56 bg-amber-600 rounded-4xl flex items-center justify-center">
        <div className="text-6xl font-bold">{count}</div>
      </div>
      <div className="flex gap-3 mt-2">
        <button className="bg-green-500 p-6 rounded-lg" onClick={handleIncrement}><FaPlus /></button>
        <button className="bg-red-300 p-6 rounded-lg" onClick={handleDecrement}><FaMinus /></button>
      </div>
    </div>
    </>
  )
}

export default App