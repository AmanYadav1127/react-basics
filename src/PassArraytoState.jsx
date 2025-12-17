import { useState } from 'react';
function PassArraytoState(){
    const[counters,setCounters]=useState([{id:1,value:0},]);
    const addCounter=()=>{
        setCounters([...counters,{id:counters.length+1,value:0}]);
    }
    const increament=(id)=>{
        setCounters(counters.map(counter=>
            counter.id===id ? {...counter,value:counter.value+1} : counter
        ));
    }
    return(
    <div>
        <button className='add-btn' onClick={addCounter}>Add Counter</button>
        <ul className='counter-list'>
            {counters.map((counter) => (
                <li key={counter.id} className='counter-item'>
                    Counter {counter.id} : {counter.value} 
                <button onClick={()=> increament(counter.id)}>Increament</button></li>
            ))}
        </ul>
    </div>
    )
}
export default PassArraytoState;