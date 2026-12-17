import React from "react";
import { Link } from "react-router-dom";
import { PixelHeart } from "./PixelIcons";

const REPO_URL = "https://github.com/Anoopgit-hub/heart-disease-ml-project";
const PAPER_URL = "https://doi.org/10.3390/a16020088";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="page-container footer-grid">
        <div className="footer-brand">
          <div className="footer-brand-row">
            <span className="brand-logo-box brand-logo-sm">
              <PixelHeart size={18} />
            </span>
            <strong className="pixel-font">PIXEL HEART</strong>
          </div>
          <p>
            An XGBoost cardiovascular risk demo with an honest 72% accuracy.
          </p>
        </div>

        <nav className="footer-links" aria-label="Footer">
          <Link to="/predict">Predictor</Link>
          <Link to="/results">Paper vs ours</Link>
          <a href={REPO_URL} target="_blank" rel="noreferrer">
            Source code
          </a>
          <a href={PAPER_URL} target="_blank" rel="noreferrer">
            Original paper
          </a>
        </nav>

        <div className="footer-stack" aria-label="Built with">
          <span className="tech-chip">React</span>
          <span className="tech-chip">FastAPI</span>
          <span className="tech-chip">XGBoost</span>
        </div>
      </div>

      <div className="page-container footer-bottom">
        <strong>Educational demo, not medical advice.</strong>
        <a href="#top" className="back-to-top">
          Back to top
        </a>
      </div>
    </footer>
  );
}
