import { useState } from "react";
import api from "../api/axios";

export default function BrandExplorer() {
  const [filters, setFilters] = useState({ city: "", niche: "" });
  const [creators, setCreators] = useState([]);

  const search = async () => {
    const { data } = await api.get("/brands/search", { params: filters });
    setCreators(data);
  };

  const sendRequest = async (creatorId) => {
    const title = prompt("Campaign title?");
    if (!title) return;
    await api.post("/brands/collaborations", { creatorId, title });
    alert("Collaboration request sent!");
  };

  return (
    <div className="page">
      <h2>Find Creators</h2>
      <div className="filters">
        <input placeholder="City" onChange={(e) => setFilters({ ...filters, city: e.target.value })} />
        <select onChange={(e) => setFilters({ ...filters, niche: e.target.value })}>
          <option value="">All niches</option>
          <option>Fashion</option><option>Food</option><option>Travel</option>
          <option>Beauty</option><option>Lifestyle</option>
        </select>
        <button onClick={search}>Search</button>
      </div>
      <div className="grid">
        {creators.map((c) => (
          <div className="card" key={c.id}>
            <h3>{c.name}</h3>
            <p>{c.niche} Creator - {c.city}</p>
            <p>{(c.followers || 0).toLocaleString()} followers · {c.engagementRate}% engagement</p>
            <button onClick={() => sendRequest(c.id)}>Send Collab Request</button>
          </div>
        ))}
        {creators.length === 0 && <p className="empty">Search to see matching creators.</p>}
      </div>
    </div>
  );
}
