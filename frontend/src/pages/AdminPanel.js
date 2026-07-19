import { useEffect, useState } from "react";
import api from "../api/axios";

export default function AdminPanel() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get("/admin/stats").then((res) => setStats(res.data));
    api.get("/admin/users").then((res) => setUsers(res.data));
  }, []);

  const removeUser = async (id) => {
    await api.delete(`/admin/users/${id}`);
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div className="page">
      <h2>Admin Panel</h2>
      {stats && (
        <div className="grid three-col">
          <div className="card stat-card"><h3>{stats.users}</h3><p>Creators</p></div>
          <div className="card stat-card"><h3>{stats.brands}</h3><p>Brands</p></div>
          <div className="card stat-card"><h3>{stats.campaigns}</h3><p>Campaigns</p></div>
        </div>
      )}
      <h3>Manage Users</h3>
      <table className="admin-table">
        <thead><tr><th>Name</th><th>Email</th><th>Role</th><th></th></tr></thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td><td>{u.email}</td><td>{u.role}</td>
              <td><button onClick={() => removeUser(u.id)}>Remove</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
