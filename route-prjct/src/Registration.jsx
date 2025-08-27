import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
function Registration() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handle=(e)=>{
    e.preventDefault();
    localStorage.setItem("name",name);
    localStorage.setItem("password",password);
    navigate("/login");
  }
  return (
    <div>
      <h2>register here</h2>
      <form onSubmit={handle}>
        <input
          type="text"
          placeholder="enter your name"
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
        <button type="submit">rgister</button>
      </form>
    </div>
  );
}

export default Registration;
