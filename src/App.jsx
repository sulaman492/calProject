import { useState } from 'react'


function App() {
  const [count, setCount] = useState(0)
  const [display, setDisplay] = useState(0)
  const [first, setFirst] = useState()
  const [second, setSecond] = useState()
  const calculator = [7, 8, 9, "+", 4, 5, 6, "-", 1, 2, 3, "*", 0, ".", "=", "/"]

  const add = (num1, num2) => {
    return num1 + num2;
  }

  const subtract = (num1, num2) => {
    return num1 - num2;
  }

  const multiply = (num1, num2) => {
    return num1 * num2;
  }

  const divide = (num1, num2) => {
    if (num2 !== 0) return num1 / num2;
  }
  
  const handleClick = (num) => {
    if (num == "+" || num == "-" || num == "*" || num == "/") {
      operation=num;
      setFirst(display)
      setDisplay(0)  
    }
    else if(num=="="){
      setSecond(display)
      console.log(operation);
      
      if(operation=="+") setDisplay(add(first,second))
      if(operation=="-") setDisplay(subtract(first,second))
      if(operation=="*") setDisplay(multiply(first,second))
      if(operation=="/") setDisplay(divide(first,second))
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

  return (
    <>
      <div className='flex flex-col justify-center items-center w-screen h-screen border border-amber-500'>
        <div className='w-1/3 h-2/3 border border-amber-500'>
          <div className='border border-green-500 h-1/4'>
            <p className='flex justify-end items-end h-full'>{display}</p>
          </div>
          <div className='border border-blue-900 grid grid-cols-4 grid-rows-3'>
            {
              calculator.map((item) => {
                return <button onClick={() => { handleClick(item) }}>{item}</button>
              })
            }
          </div>

        </div>
      </div>

    </>
  )
}

export default App
