import React, { useCallback, useEffect, useRef, useState } from "react";
import ResultsTable from "../components/ResultsTable";
import ResultsSummary from "../components/ResultsSummary";
import PixelCard from "../components/PixelCard";
import Lightbox from "../components/Lightbox";
import { PixelWarn } from "../components/PixelIcons";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";
const PAPER_URL = "https://doi.org/10.3390/a16020088";

const TABS = [
  { id: "table", label: "Table" },
  { id: "charts", label: "Charts" },
  { id: "about", label: "About" },
];

const FIGURES = [
  { file: "comparison_tuned_accuracy.png", title: "Tuned Accuracy Comparison" },
  { file: "roc_no_cluster_tuned.png", title: "ROC Curve (No Cluster)" },
  {
    file: "confusion_no_cluster_tuned.png",
    title: "Confusion Matrix (No Cluster)",
  },
  { file: "roc_with_cluster_tuned.png", title: "ROC Curve (With Cluster)" },
  {
    file: "confusion_with_cluster_tuned.png",
    title: "Confusion Matrix (With Cluster)",
  },
  { file: "kmodes_elbow.png", title: "K-Modes Elbow Curve" },
];

function FigureCard({ fig, onOpen }) {
  const [status, setStatus] = useState("loading"); // loading | ready | failed
  const src = `${API_BASE}/figures/${fig.file}`;

  return (
    <PixelCard className="figure-card">
      <h3 style={{ fontSize: "0.72rem", marginBottom: "var(--space-3)" }}>
        {fig.title}
      </h3>
      {status === "failed" ? (
        <div className="figure-fallback">
          <PixelWarn size={32} />
          <span>Figure not available. Is the API running?</span>
        </div>
      ) : (
        <button
          type="button"
          className={`figure-btn ${status === "loading" ? "is-loading" : ""}`}
          onClick={() => onOpen(fig, src)}
          aria-label={`Enlarge ${fig.title}`}
        >
          <img
            src={src}
            alt={fig.title}
            className="figure-img"
            loading="lazy"
            onLoad={() => setStatus("ready")}
            onError={() => setStatus("failed")}
          />
          <span className="figure-zoom" aria-hidden="true">
            ZOOM
          </span>
        </button>
      )}
    </PixelCard>
  );
}

export default function Results() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("table");
  const [zoomed, setZoomed] = useState(null);
  const tabRefs = useRef([]);
  const closeZoom = useCallback(() => setZoomed(null), []);

  useEffect(() => {
    let cancelled = false;

    async function loadResults() {
      try {
        const res = await fetch(`${API_BASE}/results`);
        if (!res.ok) {
          throw new Error(`Failed to fetch results (HTTP ${res.status})`);
        }
        const data = await res.json();
        if (!cancelled) {
          setRows(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Could not load comparison table.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadResults();
    return () => {
      cancelled = true;
    };
  }, []);

  // Arrow keys / Home / End move between tabs, as in a native tab list.
  const onTabKeyDown = (e) => {
    const current = TABS.findIndex((t) => t.id === activeTab);
    let next = current;
    if (e.key === "ArrowRight") next = (current + 1) % TABS.length;
    else if (e.key === "ArrowLeft") next = (current - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = TABS.length - 1;
    else return;
    e.preventDefault();
    setActiveTab(TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      <h1 className="section-title">
        PAPER <span className="section-title-highlight">VS OURS</span>
      </h1>

      <div className="tabs-wrap">
        <div
          className="brutal-tabs"
          role="tablist"
          aria-label="Results view tabs"
          onKeyDown={onTabKeyDown}
        >
          {TABS.map((tab, idx) => (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              tabIndex={activeTab === tab.id ? 0 : -1}
              className={`brutal-tab-btn ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "table" && (
        <div role="tabpanel" id="panel-table" aria-labelledby="tab-table">
          {loading && (
            <div className="skeleton-table" aria-busy="true">
              <p className="skeleton-text">Loading benchmark table...</p>
              {Array.from({ length: 5 }).map((_, idx) => (
                <div key={idx} className="skeleton-row" style={{ "--i": idx }} />
              ))}
            </div>
          )}
          {error && (
            <div className="error-box" role="alert">
              <PixelWarn size={26} />
              <div>
                {error}
                <div className="error-hint">
                  The table comes from the API. Start it with{" "}
                  <code>uv run uvicorn api.main:app --reload</code>.
                </div>
              </div>
            </div>
          )}
          {!loading && !error && (
            <>
              <ResultsSummary rows={rows} />
              <ResultsTable rows={rows} />
            </>
          )}
        </div>
      )}

      {activeTab === "charts" && (
        <div
          role="tabpanel"
          id="panel-charts"
          aria-labelledby="tab-charts"
          className="figures-grid"
        >
          {FIGURES.map((fig) => (
            <FigureCard
              key={fig.file}
              fig={fig}
              onOpen={(f, src) => setZoomed({ ...f, src })}
            />
          ))}
        </div>
      )}

      {activeTab === "about" && (
        <div role="tabpanel" id="panel-about" aria-labelledby="tab-about">
          <PixelCard
            style={{
              backgroundColor: "var(--panel-pink)",
              maxWidth: "780px",
              margin: "0 auto",
            }}
          >
            <h3 style={{ fontSize: "0.85rem", marginBottom: "var(--space-3)" }}>
              ABOUT THIS BENCHMARK
            </h3>
            <p style={{ margin: 0 }}>
              The paper reported about 87% accuracy; our leakage-free
              replication reaches about 72% (ROC-AUC about 0.78). Adding the
              clustering feature changed nothing.
            </p>
            <p style={{ margin: "var(--space-3) 0 0" }}>
              <a
                className="text-link"
                href={PAPER_URL}
                target="_blank"
                rel="noreferrer"
              >
                Read the original paper
              </a>
            </p>
          </PixelCard>
        </div>
      )}

      {zoomed && (
        <Lightbox
          src={zoomed.src}
          alt={zoomed.title}
          title={zoomed.title}
          onClose={closeZoom}
        />
      )}
    </div>
  );
}
