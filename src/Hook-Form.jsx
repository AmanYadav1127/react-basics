import React from "react";
import { useForm } from "react-hook-form";
function HookForm() {
    const {register,handleSubmit}=useForm();
    const onSubmit=(data)=>{
        console.log('form submitted',data);
    }
  return (
  <div>
   <h1>
     Hook Form Component
   </h1>
   <form onSubmit={handleSubmit(onSubmit)}>
    <label >
        Name :
        <input type="text"{...register('name')} />
    </label>
    <label >
        Email :
         <input type="text"{...register('email')} />
    </label>
    <button type="submit">Submit</button>
   </form>
    </div>
  );
}

export default HookForm;