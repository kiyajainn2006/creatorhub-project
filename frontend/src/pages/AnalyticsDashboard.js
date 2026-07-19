import { useEffect, useState } from "react";
import { Line, Pie } from "react-chartjs-2";
import Chart from "chart.js/auto";
import api from "../api/axios";

export default function AnalyticsDashboard() {
  const [rows, setRows] = useState([]);
  const [incomeByBrand, setIncomeByBrand] = useState({});

  useEffect(() => {
    api.get("/analytics").then((res) => setRows(res.data));
    api.get("/analytics/income-by-brand").then((res) => setIncomeByBrand(res.data));
  }, []);

  const lineData = {
    labels: rows.map((r) => r.month),
    datasets: [
      { label: "Followers Growth", data: rows.map((r) => r.followersGrowth), borderColor: "#C9A227" },
      { label: "Views", data: rows.map((r) => r.views), borderColor: "#D88C9A" },
      { label: "Engagement", data: rows.map((r) => r.engagement), borderColor: "#7C9885" },
    ],
  };

  const pieData = {
    labels: Object.keys(incomeByBrand),
    datasets: [{ data: Object.values(incomeByBrand), backgroundColor: ["#C9A227", "#D88C9A", "#7C9885", "#8E7CC3", "#5B8DBE"] }],
  };

  return (
    <div className="page">
      <h2>Analytics Dashboard</h2>
      <div className="grid two-col">
        <div className="card">
          <h3>Growth Trend</h3>
          {rows.length > 0 ? <Line data={lineData} /> : <p className="empty">No analytics recorded yet.</p>}
        </div>
        <div className="card">
          <h3>Income by Brand</h3>
          {Object.keys(incomeByBrand).length > 0 ? <Pie data={pieData} /> : <p className="empty">No paid campaigns yet.</p>}
        </div>
      </div>
    </div>
  );
}
