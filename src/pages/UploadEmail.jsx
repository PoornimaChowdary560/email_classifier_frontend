// src/pages/UploadEmail.jsx
import React, { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import "./UploadEmail.css";

export default function UploadEmail() {
  const [sender, setSender] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    try {
      const payload = { sender, subject, body, source: "manual" };
      await api.post("/emails/", payload);
      setMsg("Email saved and classified successfully.");
      setTimeout(() => navigate("/dashboard"), 1000);
    } catch (err) {
      setMsg(
        "Failed: " + (err.response?.data?.detail || err.message)
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-page">
      <div className="upload-card">
        <h2> Manual Email Classification</h2>
        <p className="upload-subtitle">
          Enter an email manually to classify it using MailInsight.
        </p>

        <form onSubmit={submit} className="upload-form">
          <input
            placeholder="Sender (e.g. john@example.com)"
            value={sender}
            onChange={(e) => setSender(e.target.value)}
            required
          />

          <input
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />

          <textarea
            placeholder="Email body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={8}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Classifying..." : "Submit & Classify"}
          </button>
        </form>

        {msg && <div className="upload-message">{msg}</div>}
      </div>
    </div>
  );
}
