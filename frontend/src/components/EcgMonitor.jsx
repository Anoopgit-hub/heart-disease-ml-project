import React from "react";

/**
 * Decorative heart-monitor strip: a pixel ECG trace that scrolls in steps.
 * The signal is simulated and never reflects real data.
 */
export default function EcgMonitor({ flatline = false, label = "HEART MONITOR" }) {
  return (
    <div
      className={`ecg-monitor ${flatline ? "is-flat" : ""}`.trim()}
      role="img"
      aria-label={
        flatline
          ? "Decorative flat heart monitor line"
          : "Decorative simulated heartbeat signal"
      }
    >
      <div className="ecg-head" aria-hidden="true">
        <span>{label}</span>
        <span className="ecg-live">
          <i className="ecg-led" />
          {flatline ? "NO SIGNAL" : "SIMULATED"}
        </span>
      </div>
      <div className="ecg-screen" aria-hidden="true">
        <div className="ecg-wave" />
      </div>
    </div>
  );
}
