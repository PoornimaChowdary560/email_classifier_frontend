// src/pages/CSVUpload.jsx
import React, { useState } from "react";
import api from "../api";
import "./CSVUpload.css";

export default function CSVUpload() {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!file) return setMsg("❗ Please select a CSV file.");

    setMsg("");
    setLoading(true);

    const form = new FormData();
    form.append("file", file);

    try {
      const res = await api.post("/emails/bulk_upload/", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMsg(`Successfully created ${res.data.created} emails.`);
      setFile(null);
    } catch (err) {
      setMsg(
        " Upload failed: " +
          (err.response?.data?.detail || err.message)
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="csv-page">
      <div className="csv-card">
        <h2>Bulk Email Upload</h2>
<p className="csv-subtitle">
  Upload a CSV file to classify multiple emails in one operation.
</p>


        <form onSubmit={submit} className="csv-form">
          <input
            type="file"
            accept=".csv"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Uploading..." : "Upload & Classify"}
          </button>
        </form>

        {msg && <div className="csv-message">{msg}</div>}
      </div>
    </div>
  );
}
