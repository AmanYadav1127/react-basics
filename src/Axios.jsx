import React, { useEffect, useState } from "react";
import axios from "axios";
function Axios() {
  const[data,setData]=useState([]);
      const[loading,setLoading]=useState(true);
      useEffect(() => {
               setLoading(true);
              axios.get('https://jsonplaceholder.typicode.com/posts')
                .then(response => {setData(response.data);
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

export default Axios;