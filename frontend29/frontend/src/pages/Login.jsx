import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {

    try {

      const response = await API.post(
        "/auth/login",
        {
          email,
          password
        }
      );

      localStorage.setItem(
        "token",
        response.data.token
      );

      localStorage.setItem(
        "email",
        email
      );

      // MongoDB Activity Log
      await fetch(
        "http://localhost:5000/logs",
        {
          method: "POST",
          headers: {
            "Content-Type":
            "application/json"
          },
          body: JSON.stringify({
            action: "LOGIN",
            username: email
          })
        }
      );

      alert("Login Successful");

      navigate("/dashboard");

    } catch (error) {

      console.log(error);

      alert("Login Failed");
    }
  };

  return (

    <div className="auth-container">

      <div className="auth-card">

        <h1>
          Content Publishing System
        </h1>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          onClick={login}
        >
          Login
        </button>

        <p>
          Don't have an account?
        </p>

        <button
          className="secondary-btn"
          onClick={() =>
            navigate("/register")
          }
        >
          Register
        </button>

      </div>

    </div>
  );
}

export default Login;