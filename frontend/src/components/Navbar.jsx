import React from "react";
import { Link, NavLink } from "react-router-dom";
import { PixelHeart } from "./PixelIcons";
import ApiStatus from "./ApiStatus";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/predict", label: "Predict" },
  { to: "/results", label: "Results" },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="page-container navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-logo-box">
            <PixelHeart size={22} className="icon-beat" />
          </span>
          <span>PIXEL HEART</span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <ApiStatus />
          {LINKS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                isActive ? "nav-pill active" : "nav-pill"
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
