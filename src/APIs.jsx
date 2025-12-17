import React, { useEffect, useState } from "react";
function APIs(){
    const[data,setData]=useState([]);
    const[loading,setLoading]=useState(true);
    useEffect(() => {
             setLoading(true);
            fetch('https://jsonplaceholder.typicode.com/posts')
              .then(response => response.json())
              .then(json => {setData(json);
              setLoading(false);});
          }, []);
    if(loading){
        return <h2>Loading...</h2>
    }
    return(
        <div>
           <ul>
            {data.map(item=>(
                <li key={item.id}>
                    <p>
                        <strong>{item.title}</strong>
                    </p>
                    <p>{item.body}</p>
                </li>
            ))}
           </ul>
        </div>
    )
}
export default APIs;