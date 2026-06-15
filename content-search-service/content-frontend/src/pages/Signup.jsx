import { useState } from "react";

function Signup() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  const register = () => {
    alert("Signup Successful");
    window.location.href = "/";
  };

  return (
    <div style={{ padding: "50px" }}>
      <h1>Signup</h1>

      <input
        placeholder="Name"
        onChange={(e) =>
          setUser({ ...user, name: e.target.value })
        }
      />

      <br /><br />

      <input
        placeholder="Email"
        onChange={(e) =>
          setUser({ ...user, email: e.target.value })
        }
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setUser({ ...user, password: e.target.value })
        }
      />

      <br /><br />

      <button onClick={register}>
        Register
      </button>
    </div>
  );
}

export default Signup;