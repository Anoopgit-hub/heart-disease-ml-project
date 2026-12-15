import React from "react";
import { Link, NavLink } from "react-router-dom";
import { PixelHeart } from "./PixelIcons";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="page-container navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-logo-box">
            <PixelHeart size={22} />
          </span>
          <span>PIXEL HEART</span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-pill active" : "nav-pill"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/predict"
            className={({ isActive }) =>
              isActive ? "nav-pill active" : "nav-pill"
            }
          >
            Predict
          </NavLink>
          <NavLink
            to="/results"
            className={({ isActive }) =>
              isActive ? "nav-pill active" : "nav-pill"
            }
          >
            Results
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
