import { useEffect, useState } from "react";
import api from "../api/axios";

const COLUMNS = ["Pending", "Accepted", "Rejected", "Completed"];

export default function CollaborationDashboard() {
  const [campaigns, setCampaigns] = useState([]);

  const load = () => api.get("/campaigns").then((res) => setCampaigns(res.data));
  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    await api.put(`/campaigns/${id}/status`, { status });
    load();
  };

  return (
    <div className="page">
      <h2>Collaboration Dashboard</h2>
      <div className="kanban">
        {COLUMNS.map((col) => (
          <div className="kanban-col" key={col}>
            <h3>{col}</h3>
            {campaigns.filter((c) => c.status === col).map((c) => (
              <div className="kanban-card" key={c.id}>
                <strong>{c.title}</strong>
                <p>{c.Brand?.companyName || c.User?.name}</p>
                {c.rate && <p>₹{c.rate}</p>}
                {col === "Pending" && (
                  <div className="kanban-actions">
                    <button onClick={() => updateStatus(c.id, "Accepted")}>Accept</button>
                    <button onClick={() => updateStatus(c.id, "Rejected")}>Reject</button>
                  </div>
                )}
                {col === "Accepted" && (
                  <button onClick={() => updateStatus(c.id, "Completed")}>Mark Completed</button>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
