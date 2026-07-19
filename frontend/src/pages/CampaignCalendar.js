import { useEffect, useState } from "react";
import api from "../api/axios";

export default function CampaignCalendar() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    api.get("/campaigns/calendar").then((res) => setEvents(res.data));
  }, []);

  const sorted = [...events].sort((a, b) => new Date(a.shootDate || a.deadline) - new Date(b.shootDate || b.deadline));

  return (
    <div className="page">
      <h2>Campaign Calendar</h2>
      <div className="timeline">
        {sorted.map((e) => (
          <div className="timeline-item" key={e.id}>
            <div className="timeline-dot" />
            <div>
              <strong>{e.title}</strong>
              <p>{e.status}</p>
              {e.shootDate && <p>Shoot: {new Date(e.shootDate).toLocaleDateString()}</p>}
              {e.postingDate && <p>Posting: {new Date(e.postingDate).toLocaleDateString()}</p>}
              {e.deadline && <p>Deadline: {new Date(e.deadline).toLocaleDateString()}</p>}
            </div>
          </div>
        ))}
        {sorted.length === 0 && <p className="empty">No upcoming shoots or deadlines yet.</p>}
      </div>
    </div>
  );
}
