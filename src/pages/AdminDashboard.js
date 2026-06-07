import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000/api";

function AdminDashboard({ auth, onLogout }) {
  const [activeSection, setActiveSection] = useState("overview");
  const [complaints, setComplaints] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [error, setError] = useState("");
  const [actionMessage, setActionMessage] = useState("");

  const fetchComplaints = async () => {
    try {
      setError("");
      const res = await axios.get(`${API_BASE}/complaints`);
      setComplaints(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setError("Failed to load complaints");
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${API_BASE}/categories`);
      setCategories(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchComplaints();
    fetchCategories();
  }, []);

  const stats = useMemo(() => {
    const total = complaints.length;
    const open = complaints.filter((item) => item.status === "Open").length;
    const inProgress = complaints.filter((item) => item.status === "In Progress").length;
    const resolved = complaints.filter((item) => item.status === "Resolved").length;

    const categoryMap = complaints.reduce((acc, item) => {
      const key = item.category_name || "Unknown";
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});

    const topCategory =
      Object.entries(categoryMap).sort((a, b) => b[1] - a[1])[0]?.[0] || "No data";

    return { total, open, inProgress, resolved, topCategory };
  }, [complaints]);

  const filteredComplaints = useMemo(() => {
    return complaints.filter((item) => {
      const term = search.toLowerCase();

      const matchesSearch =
        !term ||
        item.title?.toLowerCase().includes(term) ||
        item.code?.toLowerCase().includes(term) ||
        item.category_name?.toLowerCase().includes(term);

      const matchesStatus =
        !statusFilter ||
        item.status?.toLowerCase() === statusFilter.toLowerCase();

      const matchesCategory =
        !categoryFilter || String(item.category_id) === String(categoryFilter);

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [complaints, search, statusFilter, categoryFilter]);

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      setActionMessage("");
      await axios.put(`${API_BASE}/complaints/${id}/status`, { status: newStatus });
      setActionMessage("Complaint status updated successfully");
      fetchComplaints();
    } catch (err) {
      console.error(err);
      setActionMessage("Failed to update complaint status");
    }
  };

  const handleDeleteComplaint = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this complaint?");
    if (!confirmDelete) return;

    try {
      setActionMessage("");
      await axios.delete(`${API_BASE}/complaints/${id}`);
      setActionMessage("Complaint deleted successfully");
      fetchComplaints();
    } catch (err) {
      console.error(err);
      setActionMessage("Failed to delete complaint");
    }
  };

  const renderOverview = () => (
    <section className="admin-grid">
      <div className="panel wide-panel">
        <div className="panel-head">
          <div>
            <p className="section-label">OVERVIEW</p>
            <h3>System insights</h3>
          </div>
        </div>

        <div className="summary-grid">
          <div className="summary-card">
            <span>Total tickets</span>
            <h4>{stats.total}</h4>
          </div>
          <div className="summary-card">
            <span>Open workload</span>
            <h4>{stats.open + stats.inProgress}</h4>
          </div>
          <div className="summary-card">
            <span>Resolved tickets</span>
            <h4>{stats.resolved}</h4>
          </div>
          <div className="summary-card">
            <span>Top category</span>
            <h4>{stats.topCategory}</h4>
          </div>
        </div>
      </div>

      <div className="panel side-panel">
        <div className="panel-head">
          <div>
            <p className="section-label">REPORTS</p>
            <h3>Status breakdown</h3>
          </div>
        </div>

        <div className="summary-stack">
          <div className="summary-card">
            <span>Open</span>
            <h4>{stats.open}</h4>
          </div>
          <div className="summary-card">
            <span>In Progress</span>
            <h4>{stats.inProgress}</h4>
          </div>
          <div className="summary-card">
            <span>Resolved</span>
            <h4>{stats.resolved}</h4>
          </div>
        </div>
      </div>
    </section>
  );

  const renderComplaints = () => (
    <section className="panel wide-panel">
      <div className="panel-head">
        <div>
          <p className="section-label">MANAGEMENT</p>
          <h3>Complaint records</h3>
        </div>
      </div>

      <div className="filters admin-filters">
        <input
          type="text"
          placeholder="Search title, code, category"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Status</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      {error && <div className="error-box">{error}</div>}
      {actionMessage && <div className="success-box">{actionMessage}</div>}

      <div className="table-wrap">
        <table className="complaints-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Title</th>
              <th>Category</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Location</th>
              <th>Update</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {filteredComplaints.length === 0 ? (
              <tr>
                <td colSpan="8" className="empty-cell">
                  No complaints found.
                </td>
              </tr>
            ) : (
              filteredComplaints.map((item) => (
                <tr key={item.id}>
                  <td>{item.code || `CMP-${item.id}`}</td>
                  <td>{item.title}</td>
                  <td>{item.category_name}</td>
                  <td>{item.priority}</td>
                  <td>
                    <span className={`status-badge ${String(item.status).toLowerCase().replace(/\s+/g, "-")}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>{item.location}</td>
                  <td>
                    <select
                      value={item.status}
                      onChange={(e) => handleStatusUpdate(item.id, e.target.value)}
                      className="table-select"
                    >
                      <option value="Open">Open</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>
                  <td>
                    <button
                      className="danger-btn"
                      onClick={() => handleDeleteComplaint(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );

  const renderCategories = () => (
    <section className="panel">
      <div className="panel-head">
        <div>
          <p className="section-label">CATEGORIES</p>
          <h3>Available complaint categories</h3>
        </div>
      </div>

      <div className="category-grid">
        {categories.map((cat) => {
          const count = complaints.filter(
            (item) => String(item.category_id) === String(cat.id)
          ).length;

          return (
            <div className="summary-card" key={cat.id}>
              <span>{cat.name}</span>
              <h4>{count}</h4>
            </div>
          );
        })}
      </div>
    </section>
  );

  const renderReports = () => (
    <section className="panel">
      <div className="panel-head">
        <div>
          <p className="section-label">REPORTS</p>
          <h3>Complaint summary</h3>
        </div>
      </div>

      <div className="summary-grid">
        <div className="summary-card">
          <span>Total complaints</span>
          <h4>{stats.total}</h4>
        </div>
        <div className="summary-card">
          <span>Open complaints</span>
          <h4>{stats.open}</h4>
        </div>
        <div className="summary-card">
          <span>In progress</span>
          <h4>{stats.inProgress}</h4>
        </div>
        <div className="summary-card">
          <span>Resolved</span>
          <h4>{stats.resolved}</h4>
        </div>
      </div>
    </section>
  );

  return (
    <div className="dashboard-layout">
      <aside className="sidebar admin-sidebar">
        <div>
          <div className="logo-pill admin-logo">AD</div>
          <h2>CampusCare</h2>
          <p className="sidebar-role">Admin Dashboard</p>
        </div>

        <nav className="sidebar-nav">
          <button
            className={`nav-item ${activeSection === "overview" ? "active" : ""}`}
            onClick={() => setActiveSection("overview")}
          >
            Overview
          </button>
          <button
            className={`nav-item ${activeSection === "complaints" ? "active" : ""}`}
            onClick={() => setActiveSection("complaints")}
          >
            Complaints
          </button>
          <button
            className={`nav-item ${activeSection === "categories" ? "active" : ""}`}
            onClick={() => setActiveSection("categories")}
          >
            Categories
          </button>
          <button
            className={`nav-item ${activeSection === "reports" ? "active" : ""}`}
            onClick={() => setActiveSection("reports")}
          >
            Reports
          </button>
        </nav>

        <button className="logout-btn sidebar-logout" onClick={onLogout}>
          Logout
        </button>
      </aside>

      <main className="dashboard-main">
        <div className="topbar">
          <div>
            <p className="welcome-text">Administrator access</p>
            <h1>{auth?.name} Control Panel</h1>
          </div>
        </div>

        <section className="stats-grid">
          <div className="stat-card tone-blue">
            <span>Total Tickets</span>
            <h2>{stats.total}</h2>
          </div>
          <div className="stat-card tone-yellow">
            <span>Open</span>
            <h2>{stats.open}</h2>
          </div>
          <div className="stat-card tone-purple">
            <span>In Progress</span>
            <h2>{stats.inProgress}</h2>
          </div>
          <div className="stat-card tone-green">
            <span>Resolved</span>
            <h2>{stats.resolved}</h2>
          </div>
        </section>

        {activeSection === "overview" && renderOverview()}
        {activeSection === "complaints" && renderComplaints()}
        {activeSection === "categories" && renderCategories()}
        {activeSection === "reports" && renderReports()}
      </main>
    </div>
  );
}

export default AdminDashboard;