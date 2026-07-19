import { useEffect, useState } from "react";
import api from "../api/axios";

export default function OutfitInspiration() {
  const [outfits, setOutfits] = useState([]);
  const [season, setSeason] = useState("");

  const load = () => api.get("/outfits", { params: season ? { season } : {} }).then((res) => setOutfits(res.data));
  useEffect(() => { load(); }, [season]); // eslint-disable-line

  const like = async (id) => {
    await api.post(`/outfits/${id}/like`);
    load();
  };

  const saveToWishlist = async (id) => {
    await api.post(`/outfits/${id}/wishlist`);
    alert("Saved to wishlist!");
  };

  return (
    <div className="page">
      <h2>Outfit Inspiration</h2>
      <select value={season} onChange={(e) => setSeason(e.target.value)}>
        <option value="">All seasons</option>
        <option>Summer</option><option>Winter</option><option>Monsoon</option>
        <option>Spring</option><option>All Season</option>
      </select>
      <div className="grid">
        {outfits.map((o) => (
          <div className="card outfit-card" key={o.id}>
            <div className="outfit-thumb" style={{ backgroundImage: `url(${o.imageUrl})` }} />
            <p>{o.occasion} · {o.season}</p>
            <p>{o.brand} {o.price ? `· ₹${o.price}` : ""}</p>
            <div className="kanban-actions">
              <button onClick={() => like(o.id)}>♡ {o.likes}</button>
              <button onClick={() => saveToWishlist(o.id)}>Save</button>
            </div>
          </div>
        ))}
        {outfits.length === 0 && <p className="empty">No outfits uploaded yet.</p>}
      </div>
    </div>
  );
}
