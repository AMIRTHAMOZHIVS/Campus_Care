import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000/api";

function UserDashboard({ auth, onLogout }) {
  const [categories, setCategories] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [form, setForm] = useState({
    title: "",
    categoryId: "",
    priority: "Medium",
    location: "",
    description: "",
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [message, setMessage] = useState("");
  const [complaintError, setComplaintError] = useState("");
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [loadingComplaints, setLoadingComplaints] = useState(false);

  const fetchCategories = async () => {
    try {
      setLoadingCategories(true);
      const res = await axios.get(`${API_BASE}/categories`);
      const data = Array.isArray(res.data) ? res.data : [];
      setCategories(data);

      if (data.length > 0) {
        setForm((prev) => ({
          ...prev,
          categoryId: prev.categoryId || String(data[0].id),
        }));
      }
    } catch (error) {
      console.error("Category error:", error);
      setMessage("Failed to load categories");
      setCategories([]);
    } finally {
      setLoadingCategories(false);
    }
  };

const fetchComplaints = async () => {
  try {
    setLoadingComplaints(true);
    setComplaintError("");

    const res = await axios.get(`${API_BASE}/complaints`);
    console.log("complaints response:", res.data);

    const data = Array.isArray(res.data) ? res.data : [];
    setComplaints(data);
  } catch (error) {
    console.error("Complaint error:", error);
    setComplaintError(
      error?.response?.data?.message || "Failed to load complaints"
    );
    setComplaints([]);
  } finally {
    setLoadingComplaints(false);
  }
};

  useEffect(() => {
    fetchCategories();
    fetchComplaints();
  }, []);

  const stats = useMemo(() => {
    return {
      total: complaints.length,
      open: complaints.filter((item) => item.status === "Open").length,
      inProgress: complaints.filter((item) => item.status === "In Progress").length,
      resolved: complaints.filter((item) => item.status === "Resolved").length,
    };
  }, [complaints]);

  const filteredComplaints = useMemo(() => {
    return complaints.filter((item) => {
      const term = search.toLowerCase();

      const matchesSearch =
        !term ||
        item.title?.toLowerCase().includes(term) ||
        item.category_name?.toLowerCase().includes(term) ||
        item.code?.toLowerCase().includes(term);

      const matchesStatus =
        !statusFilter ||
        item.status?.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [complaints, search, statusFilter]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (
      !form.title.trim() ||
      !form.categoryId ||
      !form.location.trim() ||
      !form.description.trim()
    ) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      await axios.post(`${API_BASE}/complaints`, {
        title: form.title.trim(),
        categoryId: Number(form.categoryId),
        priority: form.priority,
        location: form.location.trim(),
        description: form.description.trim(),
      });

      setMessage("Complaint submitted successfully");
      setForm({
        title: "",
        categoryId: categories.length ? String(categories[0].id) : "",
        priority: "Medium",
        location: "",
        description: "",
      });

      fetchComplaints();
    } catch (error) {
      console.error("Submit error:", error);
      setMessage("Failed to submit complaint");
    }
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div>
          <div className="logo-pill">CC</div>
          <h2>CampusCare</h2>
          <p className="sidebar-role">Student Dashboard</p>
        </div>

        <nav className="sidebar-nav">
          <button className="nav-item active">Overview</button>
          <button className="nav-item">Complaints</button>
          <button className="nav-item">Submit Ticket</button>
          <button className="nav-item">Support</button>
        </nav>
      </aside>

      <main className="dashboard-main">
        <div className="topbar">
          <div>
            <p className="welcome-text">Welcome back</p>
            <h1>{auth?.name} Dashboard</h1>
          </div>
          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>

        <section className="stats-grid">
          <div className="stat-card tone-blue">
            <span>Total Complaints</span>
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

        <section className="dashboard-grid">
          <div className="panel">
            <div className="panel-head">
              <div>
                <p className="section-label">NEW COMPLAINT</p>
                <h3>Raise an issue</h3>
              </div>
            </div>

            <form className="dashboard-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Complaint title</label>
                <input
                  type="text"
                  name="title"
                  placeholder="Enter complaint title"
                  value={form.title}
                  onChange={handleChange}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Category</label>
                  <select
                    name="categoryId"
                    value={form.categoryId}
                    onChange={handleChange}
                    disabled={loadingCategories}
                  >
                    <option value="">
                      {loadingCategories ? "Loading categories..." : "Select category"}
                    </option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={String(cat.id)}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Priority</label>
                  <select
                    name="priority"
                    value={form.priority}
                    onChange={handleChange}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  placeholder="Enter location"
                  value={form.location}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  rows="5"
                  placeholder="Describe the complaint"
                  value={form.description}
                  onChange={handleChange}
                />
              </div>

              {message && (
                <div
                  className={
                    message.toLowerCase().includes("success")
                      ? "success-box"
                      : "error-box"
                  }
                >
                  {message}
                </div>
              )}

              <button type="submit" className="primary-btn">
                Submit Complaint
              </button>
            </form>
          </div>

          <div className="panel">
            <div className="panel-head">
              <div>
                <p className="section-label">TRACKING</p>
                <h3>My complaints</h3>
              </div>
            </div>

            <div className="filters">
              <input
                type="text"
                placeholder="Search by title, code, category"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="">All Status</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>

            {complaintError && <div className="error-box">{complaintError}</div>}

            <div className="complaint-list">
              {loadingComplaints ? (
                <p className="empty-text">Loading complaints...</p>
              ) : filteredComplaints.length === 0 ? (
                <p className="empty-text">No complaints found.</p>
              ) : (
                filteredComplaints.map((item) => (
                  <div className="complaint-card" key={item.id}>
                    <div className="complaint-card-top">
                      <div>
                        <h4>{item.title}</h4>
                        <p className="meta-text">
                          {item.code || `CMP-${item.id}`} •{" "}
                          {item.category_name || "Unknown Category"}
                        </p>
                      </div>
                      <span
                        className={`status-badge ${String(item.status || "Open")
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                      >
                        {item.status || "Open"}
                      </span>
                    </div>

                    <div className="complaint-details">
                      <span>Priority: {item.priority}</span>
                      <span>Location: {item.location}</span>
                    </div>

                    <p className="description-text">{item.description}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default UserDashboard;