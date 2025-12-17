import { use, useState } from "react";

function Forms() {
    const [formData,setformData]=useState({name:"",email:""});
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('form submitted',formData);
    }
    const handleChange = (e) => {
        console.log(formData.name);
        setformData({...formData,[e.target.name]:e.target.value});
    }
  return (
    <div>
      <h2>Forms in React</h2>
      <form onSubmit={handleSubmit}>
        <label >
            Name :
            <input type="text" name="name" value={formData.name}  onChange={handleChange} />
        </label>
        <label >
            Email :
            <input type="text" name="email" value={formData.email}  onChange={handleChange} />
        </label>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Forms;