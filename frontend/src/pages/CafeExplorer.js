import { useEffect, useState } from "react";
import api from "../api/axios";

export default function CafeExplorer() {
  const [cafes, setCafes] = useState([]);
  const [filters, setFilters] = useState({});

  const load = () => api.get("/cafes", { params: filters }).then((res) => setCafes(res.data));
  useEffect(() => { load(); }, []); // eslint-disable-line

  const toggle = (key) => setFilters((f) => ({ ...f, [key]: f[key] === "true" ? undefined : "true" }));

  return (
    <div className="page">
      <h2>Cafe Explorer</h2>
      <div className="filters">
        <input placeholder="City" onChange={(e) => setFilters({ ...filters, city: e.target.value })} />
        <select onChange={(e) => setFilters({ ...filters, budget: e.target.value })}>
          <option value="">Any budget</option>
          <option>Budget</option><option>Mid</option><option>Luxury</option>
        </select>
        <button className={filters.petFriendly ? "active" : ""} onClick={() => toggle("petFriendly")}>Pet Friendly</button>
        <button className={filters.wifi ? "active" : ""} onClick={() => toggle("wifi")}>WiFi</button>
        <button className={filters.outdoor ? "active" : ""} onClick={() => toggle("outdoor")}>Outdoor</button>
        <button className={filters.rooftop ? "active" : ""} onClick={() => toggle("rooftop")}>Rooftop</button>
        <button onClick={load}>Apply</button>
      </div>
      <div className="grid">
        {cafes.map((c) => (
          <div className="card" key={c.id}>
            <h3>{c.name}</h3>
            <p>{c.city} · {c.budget}</p>
            <p>{c.Reviews?.length || 0} reviews</p>
          </div>
        ))}
        {cafes.length === 0 && <p className="empty">No cafes match those filters yet.</p>}
      </div>
    </div>
  );
}
