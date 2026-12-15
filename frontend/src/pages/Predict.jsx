import React, { useState } from "react";
import PredictForm from "../components/PredictForm";
import ResultCard from "../components/ResultCard";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function Predict() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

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
    } catch (err) {
      setResult(null);
      setError(err.message || "Could not reach the prediction API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="predict-wrap">
      <div className="page-header">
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
          <strong>Validation / API Error:</strong> {error}
        </div>
      )}

      <ResultCard result={result} />
    </div>
  );
}
