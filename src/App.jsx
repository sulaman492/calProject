import { useState } from 'react'
import { flushSync } from 'react-dom'

function App() {
  const [count, setCount] = useState(0)
  const [display, setDisplay] = useState(0)
  const [first, setFirst] = useState()
  const [second, setSecond] = useState()
  const [operation, setOperation] = useState("")
  const calculator = [7, 8, 9, "+", 4, 5, 6, "-", 1, 2, 3, "*", 0, ".", "=", "/"]


  const add = (num1, num2) => {
    return Number(num1) + Number(num2);
  }

  const subtract = (num1, num2) => {
    return Number(num1) - Number(num2);
  }

  const multiply = (num1, num2) => {
    return Number(num1) * Number(num2);
  }

  const divide = (num1, num2) => {
    if (num2 !== 0) return Number(num1) / Number(num2);
  }
  
  const handleClick = (num) => {
    if (num == "+" || num == "-" || num == "*" || num == "/") {
      setOperation(num);
      setFirst(display)
      setDisplay(0)  
      console.log(first);
    }
    else if(num=="="){

      if(operation=="+") setDisplay(add(first,display))
      if(operation=="-") setDisplay(subtract(first,display))
      if(operation=="*") setDisplay(multiply(first,display))
      if(operation=="/") setDisplay(divide(first,display))
    }
    else {
      let val = ""
      if (display != 0) {
        val = display
      }
      num = num.toString()
      val = val + num
      setDisplay(val);
    }
  }

  const isNumber=(n)=>{
    if(n===1 || n===2 || n===3 || n===4 || n===5 || n===6 || n===7 || n===8 || n===9 || n===0){
      return true;
    }
  }

  return (
    <>
      <div className='flex flex-col justify-center items-center w-screen h-screen border border-amber-500'>
        <div className='w-1/3 h-2/3 mb-10'>
          <div className='border border-green-800 border-4 h-1/4'>
            <p className='flex justify-end items-end h-full text-4xl font-semibold bg-'>{display}</p>
          </div>
          <div className='border border-4 border-orange-900 grid grid-cols-4 grid-rows-3 h-full text-4xl font-normal'>
            {
              calculator.map((item) => {
                return <button className={`${isNumber(item) ? "text-black-800" : "text-orange-500"}`} onClick={() => { handleClick(item) }}>{item}</button>
              })
            }
          </div>

        </div>
      </div>

    </>
  )
}

export default App
