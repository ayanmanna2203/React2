import React, { useMemo, useState } from 'react'
import ChildComponent from './components/ChildComponent';


function calculateTotalSum(){
  let sum =0 
  for(let i=0 ; i<10000000 ; i++){
    sum += i;
  }
  return sum
}

// const [count , setCount]= useState(0)




function App() {
  const [count , setCount] = useState(0)
  const value = useMemo(()=>{
    return calculateTotalSum()
  },[])


  
function printHello(){
  console.log("hii helo jii");
}


  let obj =[
  count,
  printHello
]

  return (
    <div>

    <p>Value  : {count}</p>
    <button onClick={()=> setCount((p)=> p+1)}>increament</button>
    <p>Total Sum :{value}</p>
    <ChildComponent {...obj}/>
    </div>
  )
}

export default App