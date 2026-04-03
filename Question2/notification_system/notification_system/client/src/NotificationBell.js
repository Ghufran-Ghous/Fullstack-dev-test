import React, { useEffect, useState } from "react";
import { socket } from "./socket";
import axios from "axios";

export default function NotificationBell() {
  const [alerts, setAlerts] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    axios.get("http://localhost:5000/alerts").then(res => {
      setAlerts(res.data);
    });

    socket.on("new_alert", (alert) => {
      setAlerts(prev => [alert, ...prev]);
    });
  }, []);

  const unread = alerts.filter(a => !a.is_read).length;

  return (
    <div style={{ position: "relative" }}>
      <button onClick={() => setOpen(!open)}>
        🔔 {unread}
      </button>

      {open && (
        <div style={{
          position: "absolute",
          right: 0,
          background: "white",
          border: "1px solid #ccc",
          width: "300px"
        }}>
          {alerts.map(a => (
            <div key={a.id}>
              {a.message}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
