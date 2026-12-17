import React from "react";
import { Link } from "react-router-dom";
import EcgMonitor from "../components/EcgMonitor";

export default function NotFound() {
  return (
    <div className="notfound">
      <h1 className="section-title">
        404 <span className="section-title-highlight">SIGNAL LOST</span>
      </h1>
      <p className="page-subtitle">
        This page does not exist. The heart monitor is flat, but the rest of
        the site is still alive.
      </p>
      <div className="notfound-monitor">
        <EcgMonitor flatline label="PAGE MONITOR" />
      </div>
      <Link to="/" className="pixel-btn pixel-btn-lg">
        Back to home
      </Link>
    </div>
  );
}
