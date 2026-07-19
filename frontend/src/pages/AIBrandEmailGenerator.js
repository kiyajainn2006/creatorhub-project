import { useState } from "react";
import api from "../api/axios";

export default function AIBrandEmailGenerator() {
  const [form, setForm] = useState({ brandName: "", campaign: "", rate: "" });
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    const { data } = await api.post("/ai/brand-email", form);
    setEmail(data.email);
    setLoading(false);
  };

  return (
    <div className="page">
      <h2>AI Brand Email Generator</h2>
      <div className="card">
        <input placeholder="Brand name" onChange={(e) => setForm({ ...form, brandName: e.target.value })} />
        <input placeholder="Campaign" onChange={(e) => setForm({ ...form, campaign: e.target.value })} />
        <input placeholder="Rate" type="number" onChange={(e) => setForm({ ...form, rate: e.target.value })} />
        <button onClick={generate} disabled={loading}>{loading ? "Generating..." : "Generate Email"}</button>
      </div>
      {email && (
        <div className="card result-card">
          <pre>{email}</pre>
        </div>
      )}
    </div>
  );
}
