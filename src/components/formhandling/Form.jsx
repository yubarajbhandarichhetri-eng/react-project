import React, { useState } from 'react'

export const FormHandle = () => {
const[FormData, setFormData] =useState({
name:"",
Email:"",
Password:"",
gender:"",
}),

const handleChange =(e) => {
    setFormData({
        ...FormData,
        [e.target.name]: e.target.value,
    });
};
const handleSubmit =(e) => {
    e.preventDefault();
    console.log(FormData);
};
  return (
    <div>
        <h1> Registration Form </h1>
        <Form onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Enter Name" value={FormData.name} onChange={handleChange}/>
            <br>
            </br>
            <br />
         <input type="Email" name="Email" placeholder="Enter Email" value={FormData.Email} onChange={handleChange}/>
<br />
<br />
            <input type="Password" name="Password" placeholder="Enter password" value={FormData.Password} onChange={handleChange}/>


<br />
<br />
<select name="gender" value={FormData.gender} onChange={handleChange}>
    <option value=""> Select Gender</option>
        <option value="Male"> Male</option>
            <option value="Female"> Female</option>
    <option value="Other">Other</option>
</select>
<br>
</br>
<button type="submit"> Register </button>
        </Form>
    </div>
  )
}
export default FormHandle;