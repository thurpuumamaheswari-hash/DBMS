import { useState } from "react";

function Login() {

  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const login=()=>{
    localStorage.setItem("token","demo");
    window.location.href="/dashboard";
  }

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h1>Welcome Back</h1>

        <input
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button
          style={{width:"100%"}}
          onClick={login}
        >
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;