import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit=(e)=>{
e.preventDefault()
const savedname=localStorage.getItem("name")
const savedpassword=localStorage.getItem("password")

if(name===savedname && password===savedpassword){
    navigate("/home")
}else{
    alert("invalid")
}
  };
  return (
    <div>
      <h2>login here</h2>
      <form onSubmit={submit}>
        <input
          type="text"
          placeholder="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br></br>
        <input
          type="password"
          placeholder="enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        /><br></br>
        <button type="submit">login </button>
      </form>
    </div>
  );
}

export default Login;
