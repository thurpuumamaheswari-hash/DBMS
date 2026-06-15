import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ContentPage from "./pages/ContentPage";
import DraftPage from "./pages/DraftPage";
import UsersPage from "./pages/UsersPage";
import SettingsPage from "./pages/SettingsPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import ActivityLogsPage from "./pages/ActivityLogsPage";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/content" element={<ContentPage />} />

        <Route path="/drafts" element={<DraftPage />} />

        <Route path="/users" element={<UsersPage />} />

        <Route path="/settings" element={<SettingsPage />} />

        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route
  path="/activity-logs"
  element={<ActivityLogsPage />}
/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;