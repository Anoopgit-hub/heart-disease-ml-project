import React, { useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

const LABELS = {
  checking: "CHECKING",
  online: "API ONLINE",
  offline: "API OFFLINE",
};

/** Small pill that pings GET /health so you can see at a glance if the backend is up. */
export default function ApiStatus() {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    let cancelled = false;

    async function ping() {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 4000);
      try {
        const res = await fetch(`${API_BASE}/health`, {
          signal: controller.signal,
        });
        if (!cancelled) setStatus(res.ok ? "online" : "offline");
      } catch {
        if (!cancelled) setStatus("offline");
      } finally {
        clearTimeout(timer);
      }
    }

    ping();
    const id = setInterval(ping, 30000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  return (
    <span
      className={`api-status is-${status}`}
      role="status"
      title={
        status === "offline"
          ? `Could not reach ${API_BASE}. Is the FastAPI server running?`
          : `Backend: ${API_BASE}`
      }
    >
      <i className="api-dot" aria-hidden="true" />
      <span className="api-status-text">{LABELS[status]}</span>
    </span>
  );
}
