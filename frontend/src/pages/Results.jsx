import React, { useEffect, useState } from "react";
import ResultsTable from "../components/ResultsTable";
import PixelCard from "../components/PixelCard";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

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

export default function Results() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("table");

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
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "table"}
            className={`brutal-tab-btn ${activeTab === "table" ? "active" : ""}`}
            onClick={() => setActiveTab("table")}
          >
            Table
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "charts"}
            className={`brutal-tab-btn ${activeTab === "charts" ? "active" : ""}`}
            onClick={() => setActiveTab("charts")}
          >
            Charts
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "about"}
            className={`brutal-tab-btn ${activeTab === "about" ? "active" : ""}`}
            onClick={() => setActiveTab("about")}
          >
            About
          </button>
        </div>
      </div>

      {activeTab === "table" && (
        <div>
          {loading && <p>Loading benchmark table...</p>}
          {error && (
            <div className="error-box" role="alert">
              {error}
            </div>
          )}
          {!loading && !error && <ResultsTable rows={rows} />}
        </div>
      )}

      {activeTab === "charts" && (
        <div className="figures-grid">
          {FIGURES.map((fig) => (
            <PixelCard key={fig.file}>
              <h3
                style={{ fontSize: "0.72rem", marginBottom: "var(--space-3)" }}
              >
                {fig.title}
              </h3>
              <img
                src={`${API_BASE}/figures/${fig.file}`}
                alt={fig.title}
                className="figure-img"
                loading="lazy"
              />
            </PixelCard>
          ))}
        </div>
      )}

      {activeTab === "about" && (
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
            The paper reported about 87% accuracy; our leakage-free replication
            reaches about 72% (ROC-AUC about 0.78). Adding the clustering
            feature changed nothing.
          </p>
        </PixelCard>
      )}
    </div>
  );
}
