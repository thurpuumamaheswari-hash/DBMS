import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function AdminLayout({ children }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      
      <Sidebar />

      <div style={{ flex: 1 }}>
        
        <Navbar />

        <div style={{ padding: "20px" }}>
          <h2>Admin Panel</h2>

          {children}
        </div>

      </div>

    </div>
  );
}

export default AdminLayout;