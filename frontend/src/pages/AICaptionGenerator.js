import { useState } from "react";
import api from "../api/axios";

export default function AICaptionGenerator() {
  const [form, setForm] = useState({ cafeName: "", outfit: "", mood: "aesthetic" });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    const { data } = await api.post("/ai/caption", form);
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="page">
      <h2>AI Caption Generator</h2>
      <div className="card">
        <input placeholder="Cafe name" onChange={(e) => setForm({ ...form, cafeName: e.target.value })} />
        <input placeholder="Outfit" onChange={(e) => setForm({ ...form, outfit: e.target.value })} />
        <select onChange={(e) => setForm({ ...form, mood: e.target.value })}>
          <option value="aesthetic">Aesthetic</option>
          <option value="bold">Bold</option>
          <option value="cozy">Cozy</option>
          <option value="fun">Fun</option>
        </select>
        <button onClick={generate} disabled={loading}>{loading ? "Generating..." : "Generate Caption"}</button>
      </div>
      {result && (
        <div className="card result-card">
          <p><strong>Caption:</strong> {result.caption}</p>
          <p><strong>Hashtags:</strong> {result.hashtags}</p>
          <p><strong>Best posting time:</strong> {result.bestPostingTime}</p>
        </div>
      )}
    </div>
  );
}
