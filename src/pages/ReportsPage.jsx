// src/pages/ReportsPage.jsx
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { useEffect, useState } from "react";
import api from "../api";
import "./ReportsPage.css";

export default function ReportsPage() {
  const [distribution, setDistribution] = useState({});
  const [trend, setTrend] = useState({});

  useEffect(() => {
    api
      .get("/emails/reports/distribution/")
      .then((res) => setDistribution(res.data))
      .catch((err) => console.error(err));

    api
      .get("/emails/reports/trend/")
      .then((res) => setTrend(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Normalize distribution
  const normalizedDistribution = {
    Spam: (distribution.Spam || 0) + (distribution.spam || 0),
    Ham: (distribution.Ham || 0) + (distribution.ham || 0),
  };

  const pieData = Object.entries(normalizedDistribution).map(
    ([label, count]) => ({ name: label, value: count })
  );

  const trendData = Object.entries(trend).map(([date, values]) => ({
    date,
    spam: values.spam || values.Spam || 0,
    ham: values.ham || values.Ham || 0,
  }));

  const COLORS = {
  Spam: "#6366f1",   // indigo
  Ham: "#3b82f6",    // blue
};


  return (
    <div className="reports-page">
      <h2>Reports & Analytics</h2>
<p className="subtitle">
  Insights into email classification performance and trends
</p>


      <div className="reports-grid">
        {/* Pie Chart */}
        <div className="report-card">
          <h3>Spam vs Ham Distribution</h3>
          <PieChart width={300} height={300}>
            <Pie data={pieData} dataKey="value" outerRadius={100} label>
              {pieData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[entry.name] || "#8884d8"}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>

        {/* Line Chart */}
        <div className="report-card wide">
          <h3>Email Classification Trend</h3>
          <LineChart width={600} height={300} data={trendData}>
            <CartesianGrid stroke="#e0e0e0" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="spam" stroke="#6366f1" strokeWidth={2} />
<Line type="monotone" dataKey="ham" stroke="#3b82f6" strokeWidth={2} />

          </LineChart>
        </div>
      </div>

      {/* Downloads */}
      <div className="download-card">
        <h3>Export Reports</h3>
        <div className="download-actions">
          <a
            href="http://localhost:8000/api/emails/reports/export/csv/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download CSV
          </a>
          <a
            href="http://localhost:8000/api/emails/reports/export/pdf/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download PDF
          </a>
        </div>
      </div>
    </div>
  );
}
