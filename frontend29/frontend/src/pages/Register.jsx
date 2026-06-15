import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "AUTHOR"
  });

  const register = async () => {

    try {

      await API.post(
        "/auth/register",
        user
      );

      // MongoDB Activity Log
      await fetch(
        "http://localhost:5000/logs",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            action: "REGISTER",
            username: user.email
          })
        }
      );

      alert("Registration Successful");

      navigate("/");

    } catch (error) {

      console.log(error);

      alert("Registration Failed");
    }
  };

  return (

    <div className="auth-container">

      <div className="auth-card">

        <h1>Register</h1>

        <input
          type="text"
          placeholder="Enter Name"
          value={user.name}
          onChange={(e) =>
            setUser({
              ...user,
              name: e.target.value
            })
          }
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={user.email}
          onChange={(e) =>
            setUser({
              ...user,
              email: e.target.value
            })
          }
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={user.password}
          onChange={(e) =>
            setUser({
              ...user,
              password: e.target.value
            })
          }
        />

        <button onClick={register}>
          Register
        </button>

        <p>
          Already have an account?
        </p>

        <button
          className="secondary-btn"
          onClick={() => navigate("/")}
        >
          Back To Login
        </button>

      </div>

    </div>
  );
}

export default Register;