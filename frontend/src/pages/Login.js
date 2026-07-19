import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "", role: "creator" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/login", form);
      login(data.token, { ...data.user, role: form.role });
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-page">
      <form onSubmit={submit} className="auth-form">
        <h2>Log in to CreatorHub</h2>
        {error && <p className="error">{error}</p>}
        <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="creator">Creator</option>
          <option value="brand">Brand</option>
        </select>
        <input type="email" placeholder="Email" required
          onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input type="password" placeholder="Password" required
          onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button type="submit">Log In</button>
        <p>No account? <Link to="/signup">Sign up</Link></p>
      </form>
    </div>
  );
}
