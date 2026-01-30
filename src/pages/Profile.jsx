// src/pages/Profile.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import "./Profile.css";

function Profile() {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [csvFile, setCsvFile] = useState(null);
  const [sender, setSender] = useState("");
  const [recipient, setRecipient] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchEmails();
  }, []);

  const fetchEmails = async () => {
    setLoading(true);
    try {
      const res = await api.get("/emails/");
      setEmails(res.data.results || res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const handleManualSubmit = async (e) => {
    e.preventDefault();
    await api.post("/emails/", {
      sender,
      recipient,
      subject,
      body,
      source: "manual",
    });
    setSender("");
    setRecipient("");
    setSubject("");
    setBody("");
    fetchEmails();
  };

  

  const handleCsvUpload = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("file", csvFile);
    await api.post("/emails/bulk_upload/", formData);
    setCsvFile(null);
    fetchEmails();
  };

  return (
    <div className="layout">
        {/* Sidebar */}
<aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
  <div className="sidebar-title">
    <span className="logo-text">MailInsight</span>
  </div>

  <nav>
    <button
      onClick={() => {
        navigate("/dashboard");
        setSidebarOpen(false);
      }}
    >
      Dashboard
    </button>
    <button
      onClick={() => {
        navigate("/upload");
        setSidebarOpen(false);
      }}
    >
      Manual Upload
    </button>
    <button
      onClick={() => {
        navigate("/upload-csv");
        setSidebarOpen(false);
      }}
    >
      CSV Upload
    </button>
    <button
      onClick={() => {
        navigate("/inbox");
        setSidebarOpen(false);
      }}
    >
      Inbox
    </button>
    <button
      onClick={() => {
        navigate("/reports");
        setSidebarOpen(false);
      }}
    >
      Reports
    </button>
  </nav>

  <button className="logout-link" onClick={handleLogout}>
    Logout
  </button>
</aside>

{/* Backdrop */}
<div
  className={`sidebar-backdrop ${sidebarOpen ? "open" : ""}`}
  onClick={() => setSidebarOpen(false)}
/>

      {/* MAIN CONTENT */}
      <main className="dashboard">
        {/* HEADER */}
        <header className="dashboard-header">
          <button
            className="menu-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>

          <div>
            <h2>Dashboard</h2>
            <p className="subtitle">Email Classification Overview</p>
          </div>
        </header>

        {/* STATS */}
        <div className="stats">
          <div className="stat-box">
            <p>Total Emails</p>
            <h3>{emails.length}</h3>
          </div>
          <div className="stat-box">
            <p>Classified</p>
            <h3>{emails.filter(e => e.label).length}</h3>
          </div>
          <div className="stat-box">
            <p>Accuracy</p>
            <h3>96%</h3>
          </div>
        </div>

        {/* FORMS */}
        <div className="dashboard-grid">
          <div className="card">
            <h3>Manual Classification</h3>
            <form onSubmit={handleManualSubmit}>
              <input placeholder="Sender" value={sender} onChange={e => setSender(e.target.value)} />
              <input placeholder="Recipient" value={recipient} onChange={e => setRecipient(e.target.value)} />
              <input placeholder="Subject" value={subject} onChange={e => setSubject(e.target.value)} />
              <textarea placeholder="Email body" rows="4" value={body} onChange={e => setBody(e.target.value)} />
              <button type="submit">Classify Email</button>
            </form>
          </div>

          <div className="card">
            <h3>CSV Upload</h3>
            <form onSubmit={handleCsvUpload}>
              <input type="file" accept=".csv" onChange={e => setCsvFile(e.target.files[0])} />
              <button type="submit">Upload & Classify</button>
            </form>
          </div>
        </div>

        {/* TABLE */}
        <div className="card full-width">
          <h3>Classified Emails</h3>
          {loading ? (
            <p>Loading...</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Label</th>
                  <th>Confidence</th>
                  <th>Source</th>
                </tr>
              </thead>
              <tbody>
                {emails.map(email => (
                  <tr key={email.id}>
                    <td>{email.subject}</td>
                    <td>
                      <span className={`badge ${email.label}`}>
                        {email.label || "N/A"}
                      </span>
                    </td>
                    <td>{email.confidence ? (email.confidence * 100).toFixed(1) + "%" : "N/A"}</td>
                    <td>{email.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
}

export default Profile;
