import React, { useState } from "react";
import PredictForm from "../components/PredictForm";
import ResultCard from "../components/ResultCard";
import { PixelHeart, PixelWarn } from "../components/PixelIcons";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function Predict() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [runId, setRunId] = useState(0);

  const handlePredict = async (payload) => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        if (Array.isArray(data.detail)) {
          const messages = data.detail.map((err) => {
            const loc = err.loc ? err.loc.slice(1).join(".") : "input";
            return `${loc}: ${err.msg}`;
          });
          throw new Error(messages.join(" | "));
        }
        throw new Error(data.detail || "Prediction request failed.");
      }

      setResult(data);
      setRunId((id) => id + 1);
    } catch (err) {
      setResult(null);
      setError(err.message || "Could not reach the prediction API.");
    } finally {
      setLoading(false);
    }
  };

  const looksOffline = /failed to fetch|networkerror|load failed|reach/i.test(
    error,
  );

  return (
    <div className="predict-wrap">
      <div className="page-header">
        <PixelHeart size={52} className="icon-beat page-header-icon" />
        <h1 className="section-title">
          RISK <span className="section-title-highlight">PREDICTOR</span>
        </h1>
        <p className="page-subtitle">
          Enter patient measurements below to run the trained XGBoost
          classifier.
        </p>
      </div>

      <PredictForm onSubmit={handlePredict} loading={loading} />

      {error && (
        <div className="error-box" role="alert">
          <PixelWarn size={26} />
          <div>
            <strong>Validation / API Error:</strong> {error}
            {looksOffline && (
              <div className="error-hint">
                Start the backend with{" "}
                <code>uv run uvicorn api.main:app --reload</code> and try
                again.
              </div>
            )}
          </div>
        </div>
      )}

      <ResultCard key={runId} result={result} />

      {/* Announces the result to screen readers */}
      <div className="sr-only" role="status" aria-live="polite">
        {result
          ? `Estimated probability ${(result.probability * 100).toFixed(1)} percent, ${result.label}.`
          : ""}
      </div>
    </div>
  );
}
