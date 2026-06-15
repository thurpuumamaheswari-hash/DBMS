import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2>🚀 CPS</h2>

      <Link to="/dashboard">🏠 Dashboard</Link>

      <Link to="/content">📄 Content</Link>

      <Link to="/drafts">📝 Drafts</Link>

      <Link to="/users">👥 Users</Link>

      <Link to="/activity-logs">📝 Activity Logs</Link>

      <Link to="/analytics">📊 Analytics</Link>

      <Link to="/settings">⚙ Settings</Link>

    </div>
  );
}

export default Sidebar;