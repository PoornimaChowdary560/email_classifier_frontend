// src/pages/Inbox.jsx
import React, { useEffect, useState } from "react";
import api from "../api";
import { Link } from "react-router-dom";
import "./Inbox.css";

export default function Inbox() {
  const [emails, setEmails] = useState([]);
  const [page, setPage] = useState(1);
  const [next, setNext] = useState(null);
  const [prev, setPrev] = useState(null);
  const [label, setLabel] = useState("");
  const [sender, setSender] = useState("");

  const fetchEmails = async (p = 1) => {
    try {
      const params = { page: p };
      if (label) params.label = label;
      if (sender) params.sender = sender;

      const res = await api.get("/emails/", { params });
      setEmails(res.data.results);
      setNext(res.data.next);
      setPrev(res.data.previous);
      setPage(p);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEmails(1);
  }, []);

  return (
    <div className="inbox-container">
      <div className="inbox-header">
  <h2>Inbox</h2>
  <p className="subtitle">All classified emails in one place</p>
</div>


      {/* Filters */}
      <div className="filter-bar">
        <input
          placeholder="Filter by label"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        />
        <input
          placeholder="Filter by sender"
          value={sender}
          onChange={(e) => setSender(e.target.value)}
        />
        <button onClick={() => fetchEmails(1)}>Apply Filters</button>
      </div>

      {/* Table */}
      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Subject</th>
              <th>Sender</th>
              <th>Label</th>
              <th>Confidence</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {emails.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty">
                  No emails found
                </td>
              </tr>
            ) : (
              emails.map((e) => (
                <tr key={e.id}>
                  <td>{e.subject}</td>
                  <td>{e.sender}</td>
                  <td>
                    <span className={`badge ${e.label}`}>
                      {e.label || "N/A"}
                    </span>
                  </td>
                  <td>
                    {e.confidence != null
                      ? (e.confidence * 100).toFixed(1) + "%"
                      : "N/A"}
                  </td>
                  <td>
                    <Link className="view-link" to={`/emails/${e.id}`}>
                      View
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button disabled={!prev} onClick={() => fetchEmails(page - 1)}>
          ← Previous
        </button>
        <span>Page {page}</span>
        <button disabled={!next} onClick={() => fetchEmails(page + 1)}>
          Next →
        </button>
      </div>
    </div>
  );
}
