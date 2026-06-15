import { Routes, Route, Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="page">
      <h1>Dashboard</h1>
      <p>Content Publishing System</p>
    </div>
  );
}

function CreateContent() {
  return (
    <div className="page">
      <h1>Create Content</h1>
    </div>
  );
}

function Drafts() {
  return (
    <div className="page">
      <h1>Drafts</h1>
    </div>
  );
}

function PublishedContent() {
  return (
    <div className="page">
      <h1>Published Content</h1>
    </div>
  );
}

function Search() {
  return (
    <div className="page">
      <h1>Semantic Search</h1>
    </div>
  );
}

function Settings() {
  return (
    <div className="page">
      <h1>Settings</h1>
    </div>
  );
}

export default function App() {
  return (
    <div className="container">
      <div className="sidebar">
        <h2>CPS</h2>

        <Link to="/">Dashboard</Link>
        <Link to="/create">Create Content</Link>
        <Link to="/drafts">Drafts</Link>
        <Link to="/published">Published</Link>
        <Link to="/search">Search</Link>
        <Link to="/settings">Settings</Link>
      </div>

      <div className="content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/create" element={<CreateContent />} />
          <Route path="/drafts" element={<Drafts />} />
          <Route path="/published" element={<PublishedContent />} />
          <Route path="/search" element={<Search />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </div>
  );
}