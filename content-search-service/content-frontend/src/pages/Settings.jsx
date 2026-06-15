import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import ThemeToggle from "../components/ThemeToggle";

function Settings() {

  const [darkMode, setDarkMode] =
    useState(false);

  return (
    <MainLayout>

      <h1>Settings</h1>

      <ThemeToggle
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <br /><br />

      <button>
        Change Password
      </button>

      <br /><br />

      <button>
        Enable Notifications
      </button>

    </MainLayout>
  );
}

export default Settings;