import { useState } from 'react';
function StateDemo(){
    const[count,setCount]=useState(0);
    const[step,setStep]=useState(1);
    return (
        <div className="container">
            <h1>Counter Value : {count}</h1>
            <input type="number" value={step} onChange={(e)=>setStep(parseInt(e.target.value))}/>
            <button onClick={()=> setCount(count+step)}>Increament</button>
            <button onClick={()=> setCount(count-step)}>Decreament</button>
        </div>
    )
}

export default StateDemo;