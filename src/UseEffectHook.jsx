import {useState} from 'react';
import { useEffect } from 'react';

function UseEffectHook(){
    const [count, setCount] = useState(0);
    useEffect(() => {
        document.title = `You clicked ${count} times`;
    }, [count]);
    const incrementCount = () => {
        setCount(count + 1);
        // document.title = `You clicked ${count + 1} times`;
    }

    return(
        <div>
            <h1>Use Effect Demo</h1>
            <button onClick={incrementCount}>Increament</button>
        </div>
    )
}
export default UseEffectHook;