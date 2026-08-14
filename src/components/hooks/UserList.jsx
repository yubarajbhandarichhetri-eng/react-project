
import React, { useState } from "react";
const UserList =() =>{
    const [name, setName] = useState(" ");
    console.log("name", name);
    const [Email, SetEmail] = useState(" ");
    console.log("Email", Email);
    return(
        <>
        <div>
            <label>Name:</label>
        <input type="text" name="field" placeholder="Enter your Name" onChange={(e) => setName(e.target.value)}/>
        <br></br>
        <br />
        <label>Email:</label>
        <input type="text" Email="field" placeholder="Enter your Email" onChange={(e) => SetEmail(e.target.value)}/>

        </div>
        </>
    )
}
export default UserList;