import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Email:", email);
    console.log("Password:", password);
    alert("Login clicked");
    localStorage.setItem("token", password);
    navigate("/admin");
  };
  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleLogin}>
        <h1>Login</h1>
<br />
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" onClick={() => window.location.href = "/admin"}>Login</button>
      </form>
    </div>
  );
}

export default Login;