import React, { useState } from "react";
import PixelCard from "./PixelCard";

const INITIAL_VALUES = {
  age_years: 52,
  gender: 2,
  height_cm: 170,
  weight_kg: 80,
  ap_hi: 130,
  ap_lo: 85,
  cholesterol: 2,
  gluc: 1,
  smoke: 0,
  alco: 0,
  active: 1,
};

export default function PredictForm({ onSubmit, loading }) {
  const [form, setForm] = useState(INITIAL_VALUES);

  const handleNumberChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value === "" ? "" : Number(value),
    }));
  };

  const handleSelectChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: Number(value),
    }));
  };

  const handleToggleChange = (field) => {
    setForm((prev) => ({
      ...prev,
      [field]: prev[field] === 1 ? 0 : 1,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <PixelCard>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="age_years">Age (Years)</label>
            <input
              id="age_years"
              type="number"
              className="pixel-input"
              min={30}
              max={65}
              step="1"
              required
              value={form.age_years}
              onChange={(e) => handleNumberChange("age_years", e.target.value)}
            />
            <span className="form-hint">Allowed range: 30 to 65 years</span>
          </div>

          <div className="form-field">
            <label htmlFor="gender">Biological Sex</label>
            <select
              id="gender"
              className="pixel-select"
              value={form.gender}
              onChange={(e) => handleSelectChange("gender", e.target.value)}
            >
              <option value={1}>Female (1)</option>
              <option value={2}>Male (2)</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="height_cm">Height (cm)</label>
            <input
              id="height_cm"
              type="number"
              className="pixel-input"
              min={140}
              max={210}
              step="1"
              required
              value={form.height_cm}
              onChange={(e) => handleNumberChange("height_cm", e.target.value)}
            />
            <span className="form-hint">Allowed range: 140 to 210 cm</span>
          </div>

          <div className="form-field">
            <label htmlFor="weight_kg">Weight (kg)</label>
            <input
              id="weight_kg"
              type="number"
              className="pixel-input"
              min={40}
              max={150}
              step="0.5"
              required
              value={form.weight_kg}
              onChange={(e) => handleNumberChange("weight_kg", e.target.value)}
            />
            <span className="form-hint">Allowed range: 40 to 150 kg</span>
          </div>

          <div className="form-field">
            <label htmlFor="ap_hi">Systolic BP (ap_hi)</label>
            <input
              id="ap_hi"
              type="number"
              className="pixel-input"
              min={90}
              max={200}
              step="1"
              required
              value={form.ap_hi}
              onChange={(e) => handleNumberChange("ap_hi", e.target.value)}
            />
            <span className="form-hint">
              Upper number (90–200 mmHg, must exceed diastolic)
            </span>
          </div>

          <div className="form-field">
            <label htmlFor="ap_lo">Diastolic BP (ap_lo)</label>
            <input
              id="ap_lo"
              type="number"
              className="pixel-input"
              min={60}
              max={120}
              step="1"
              required
              value={form.ap_lo}
              onChange={(e) => handleNumberChange("ap_lo", e.target.value)}
            />
            <span className="form-hint">Lower number (60–120 mmHg)</span>
          </div>

          <div className="form-field">
            <label htmlFor="cholesterol">Cholesterol Level</label>
            <select
              id="cholesterol"
              className="pixel-select"
              value={form.cholesterol}
              onChange={(e) =>
                handleSelectChange("cholesterol", e.target.value)
              }
            >
              <option value={1}>Normal</option>
              <option value={2}>Above normal</option>
              <option value={3}>Well above normal</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="gluc">Glucose Level</label>
            <select
              id="gluc"
              className="pixel-select"
              value={form.gluc}
              onChange={(e) => handleSelectChange("gluc", e.target.value)}
            >
              <option value={1}>Normal</option>
              <option value={2}>Above normal</option>
              <option value={3}>Well above normal</option>
            </select>
          </div>
        </div>

        <div className="toggles-grid">
          <div className="form-field">
            <label id="label-smoke">Smoking</label>
            <div className="pill-switch-row">
              <button
                type="button"
                role="switch"
                aria-checked={form.smoke === 1}
                aria-labelledby="label-smoke"
                className={`pill-switch ${form.smoke === 1 ? "is-on" : ""}`}
                onClick={() => handleToggleChange("smoke")}
              >
                <span className="pill-switch-knob" />
              </button>
              <span className="pill-switch-text">
                {form.smoke === 1 ? "YES" : "NO"}
              </span>
            </div>
          </div>

          <div className="form-field">
            <label id="label-alco">Alcohol Intake</label>
            <div className="pill-switch-row">
              <button
                type="button"
                role="switch"
                aria-checked={form.alco === 1}
                aria-labelledby="label-alco"
                className={`pill-switch ${form.alco === 1 ? "is-on" : ""}`}
                onClick={() => handleToggleChange("alco")}
              >
                <span className="pill-switch-knob" />
              </button>
              <span className="pill-switch-text">
                {form.alco === 1 ? "YES" : "NO"}
              </span>
            </div>
          </div>

          <div className="form-field">
            <label id="label-active">Physically Active</label>
            <div className="pill-switch-row">
              <button
                type="button"
                role="switch"
                aria-checked={form.active === 1}
                aria-labelledby="label-active"
                className={`pill-switch ${form.active === 1 ? "is-on" : ""}`}
                onClick={() => handleToggleChange("active")}
              >
                <span className="pill-switch-knob" />
              </button>
              <span className="pill-switch-text">
                {form.active === 1 ? "YES" : "NO"}
              </span>
            </div>
          </div>
        </div>

        <div className="form-submit-row">
          <button
            type="submit"
            className="pixel-btn pixel-btn-lg"
            disabled={loading}
          >
            {loading ? "SCANNING..." : "RUN PREDICTION"}
          </button>
        </div>
      </form>
    </PixelCard>
  );
}
