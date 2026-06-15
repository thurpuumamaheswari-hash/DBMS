import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SettingsPage() {

  const navigate = useNavigate();

  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: ""
  });

  const logout = () => {

    localStorage.removeItem("token");

    alert("Logged Out Successfully");

    navigate("/");
  };

  const changePassword = () => {

    if (
      passwordData.oldPassword === "" ||
      passwordData.newPassword === ""
    ) {

      alert("Please Fill All Fields");

      return;
    }

    alert(
      "Password Change Feature Ready For Backend Integration"
    );

    setPasswordData({
      oldPassword: "",
      newPassword: ""
    });
  };

  return (

    <div className="content">

      <h1>⚙ Settings</h1>

      <div className="card">

        <h2>👤 User Profile</h2>

        <br />

        <p>
          Content Publishing System User
        </p>

      </div>

      <br />

      <div className="card">

        <h2>🔑 Change Password</h2>

        <br />

        <input
          type="password"
          placeholder="Old Password"
          value={passwordData.oldPassword}
          onChange={(e) =>
            setPasswordData({
              ...passwordData,
              oldPassword: e.target.value
            })
          }
        />

        <br /><br />

        <input
          type="password"
          placeholder="New Password"
          value={passwordData.newPassword}
          onChange={(e) =>
            setPasswordData({
              ...passwordData,
              newPassword: e.target.value
            })
          }
        />

        <br /><br />

        <button
          onClick={changePassword}
        >
          Change Password
        </button>

      </div>

      <br />

      <div className="card">

        <h2>🚪 Logout</h2>

        <br />

        <button
          onClick={logout}
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default SettingsPage;