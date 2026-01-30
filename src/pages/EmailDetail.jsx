// src/pages/EmailDetail.jsx
import React, { useEffect, useState } from "react";
import api from "../api";
import { useParams, useNavigate } from "react-router-dom";
import "./EmailDetail.css";

export default function EmailDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [email, setEmail] = useState(null);
  const [newLabel, setNewLabel] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get(`/emails/${id}/`);
        setEmail(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  const reclassify = async () => {
    if (!newLabel) return alert("Enter a label");
    try {
      await api.post(`/emails/${id}/reclassify/`, { label: newLabel });
      navigate("/dashboard");
    } catch {
      alert("Failed to reclassify");
    }
  };

  if (loading) return <div className="loading">Loading email...</div>;
  if (!email) return <div>Error loading email</div>;

  return (
    <div className="email-detail">
      {/* Header */}
      <div className="detail-header">
  <button className="back-btn" onClick={() => navigate(-1)}>
    Back
  </button>
  <div>
    <h2>{email.subject}</h2>
    <p className="subtitle">Email details & classification</p>
  </div>
</div>


      {/* Meta */}
      <div className="meta-card">
        <p><strong>From:</strong> {email.sender}</p>
        <p><strong>To:</strong> {email.recipient}</p>
        <p>
          <strong>Label:</strong>{" "}
          <span className={`badge ${email.label}`}>
            {email.label}
          </span>{" "}
          ({email.confidence
            ? (email.confidence * 100).toFixed(1) + "%"
            : "N/A"})
        </p>
      </div>

      {/* Content */}
      <div className="content-grid">
        <div className="content-card">
          <h4>Raw Email</h4>
          <pre>{email.body}</pre>
        </div>

        <div className="content-card">
          <h4>Cleaned Text</h4>
          <pre>{email.cleaned_text}</pre>
        </div>
      </div>

      {/* Reclassify */}
      <div className="reclassify-card">
        <h4>Reclassify Email</h4>
        <div className="reclassify-actions">
          <input
            placeholder="New label (e.g. spam, ham)"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
          />
          <button onClick={reclassify}>Save</button>
        </div>
      </div>
    </div>
  );
}
