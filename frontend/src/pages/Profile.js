import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get("/users/me").then((res) => setProfile(res.data));
  }, []);

  const save = async () => {
    setSaving(true);
    const { data } = await api.put("/users/me", profile);
    setProfile(data);
    setSaving(false);
  };

  if (!profile) return <p className="loading">Loading profile...</p>;

  return (
    <div className="page">
      <h2>My Profile</h2>
      <div className="card profile-card">
        <label>Name</label>
        <input value={profile.name || ""} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
        <label>Bio</label>
        <textarea value={profile.bio || ""} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} />
        <label>Niche</label>
        <select value={profile.niche || ""} onChange={(e) => setProfile({ ...profile, niche: e.target.value })}>
          <option>Fashion</option><option>Food</option><option>Travel</option>
          <option>Beauty</option><option>Lifestyle</option>
        </select>
        <label>Instagram handle</label>
        <input value={profile.instagramHandle || ""} onChange={(e) => setProfile({ ...profile, instagramHandle: e.target.value })} />
        <label>City</label>
        <input value={profile.city || ""} onChange={(e) => setProfile({ ...profile, city: e.target.value })} />
        <label>Followers</label>
        <input type="number" value={profile.followers || 0} onChange={(e) => setProfile({ ...profile, followers: e.target.value })} />
        <label>Average Views</label>
        <input type="number" value={profile.avgViews || 0} onChange={(e) => setProfile({ ...profile, avgViews: e.target.value })} />
        <label>Engagement Rate (%)</label>
        <input type="number" value={profile.engagementRate || 0} onChange={(e) => setProfile({ ...profile, engagementRate: e.target.value })} />
        <button onClick={save} disabled={saving}>{saving ? "Saving..." : "Save Profile"}</button>
      </div>
    </div>
  );
}
