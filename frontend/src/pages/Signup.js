import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const [form, setForm] = useState({ role: "creator" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/signup", form);
      login(data.token, data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="auth-page">
      <form onSubmit={submit} className="auth-form">
        <h2>Create your account</h2>
        {error && <p className="error">{error}</p>}
        <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="creator">I'm a Creator</option>
          <option value="brand">I'm a Brand</option>
        </select>
        {form.role === "creator" ? (
          <>
            <input placeholder="Full name" required onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <select onChange={(e) => setForm({ ...form, niche: e.target.value })}>
              <option value="">Select niche</option>
              <option>Fashion</option><option>Food</option><option>Travel</option>
              <option>Beauty</option><option>Lifestyle</option>
            </select>
          </>
        ) : (
          <input placeholder="Company name" required onChange={(e) => setForm({ ...form, companyName: e.target.value })} />
        )}
        <input placeholder="City" onChange={(e) => setForm({ ...form, city: e.target.value })} />
        <input type="email" placeholder="Email" required onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input type="password" placeholder="Password" required onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button type="submit">Sign Up</button>
        <p>Already have an account? <Link to="/login">Log in</Link></p>
      </form>
    </div>
  );
}
