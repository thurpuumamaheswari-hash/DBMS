import Sidebar from "../components/Sidebar";

function Dashboard() {

  return (

    <div className="layout">

      <Sidebar />

      <div className="content">

        <h1
          style={{
            marginBottom: "30px"
          }}
        >
          📊 Content Publishing Dashboard
        </h1>

        <div className="cards">

          <div className="card">

            <h2>👥 Users</h2>

            <br />

            <p>
              View and manage registered users.
            </p>

          </div>

          <div className="card">

            <h2>📄 Content</h2>

            <br />

            <p>
              Create, publish and manage content.
            </p>

          </div>

          <div className="card">

            <h2>📝 Drafts</h2>

            <br />

            <p>
              Save and manage draft content.
            </p>

          </div>

          <div className="card">

            <h2>⚙ Settings</h2>

            <br />

            <p>
              Manage profile and account settings.
            </p>

          </div>

        

          <div className="card">

            <h2>📈 Analytics</h2>

            <br />

            <p>
              View platform statistics.
            </p>

          </div>

          <div className="card">

            <h2>🔒 Security</h2>

            <br />

            <p>
              Role-based access and JWT security.
            </p>

          </div>

        </div>

        <br />

        <div className="card">

          <h2>🚀 Project Overview</h2>

          <br />

          <p>
            Content Publishing and Draft Management System
            built using React, FastAPI, Spring Boot and PostgreSQL.
          </p>

          <br />

          <p>
            Features:
          </p>

          <ul
            style={{
              marginLeft: "20px",
              marginTop: "10px"
            }}
          >
            <li>User Registration & Login</li>
            <li>JWT Authentication</li>
            <li>Role Based Access Control</li>
            <li>Content Management</li>
            <li>Draft Management</li>
            <li>User Management</li>
            <li>Content Publishing</li>
            <li>Draft Management</li>
            <li>Analytics Dashboard</li>
            <li>Settings Management</li>
            <li>Password Management</li>
            
          </ul>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;