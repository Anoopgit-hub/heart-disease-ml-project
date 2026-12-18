import React, { useState } from "react";
import PixelCard from "./PixelCard";
import {
  PixelPerson,
  PixelECG,
  PixelDrop,
  PixelBolt,
  PixelWarn,
} from "./PixelIcons";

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

// Made-up people that fill the form so you can see each result colour quickly.
const SAMPLES = [
  {
    key: "low",
    label: "Low sample",
    values: {
      age_years: 34,
      gender: 1,
      height_cm: 165,
      weight_kg: 58,
      ap_hi: 110,
      ap_lo: 70,
      cholesterol: 1,
      gluc: 1,
      smoke: 0,
      alco: 0,
      active: 1,
    },
  },
  {
    key: "mid",
    label: "Mid sample",
    values: {
      age_years: 47,
      gender: 1,
      height_cm: 160,
      weight_kg: 72,
      ap_hi: 125,
      ap_lo: 82,
      cholesterol: 2,
      gluc: 1,
      smoke: 0,
      alco: 0,
      active: 1,
    },
  },
  {
    key: "high",
    label: "High sample",
    values: {
      age_years: 61,
      gender: 2,
      height_cm: 172,
      weight_kg: 96,
      ap_hi: 150,
      ap_lo: 95,
      cholesterol: 3,
      gluc: 2,
      smoke: 0,
      alco: 0,
      active: 0,
    },
  },
];

const RANGES = {
  age_years: { min: 30, max: 65 },
  height_cm: { min: 140, max: 210 },
  weight_kg: { min: 40, max: 150 },
  ap_hi: { min: 90, max: 200 },
  ap_lo: { min: 60, max: 120 },
};

// Returns a short message when a number field is out of range, otherwise "".
function problemFor(field, form) {
  const { min, max } = RANGES[field];
  const value = form[field];
  if (value === "" || Number.isNaN(value)) return "Enter a number.";
  if (value < min || value > max) return `Must be between ${min} and ${max}.`;
  if (field === "ap_hi" && form.ap_lo !== "" && value <= form.ap_lo) {
    return "Must be higher than the lower number.";
  }
  if (field === "ap_lo" && form.ap_hi !== "" && value >= form.ap_hi) {
    return "Must be lower than the upper number.";
  }
  return "";
}

function liveBmi(form) {
  const h = Number(form.height_cm);
  const w = Number(form.weight_kg);
  if (!h || !w) return null;
  return w / (h / 100) ** 2;
}

function liveMap(form) {
  const hi = Number(form.ap_hi);
  const lo = Number(form.ap_lo);
  if (!hi || !lo) return null;
  return (2 * lo + hi) / 3;
}

function SectionTitle({ icon: Icon, children }) {
  return (
    <h3 className="form-section-title">
      <span className="form-section-icon">
        <Icon size={22} />
      </span>
      {children}
    </h3>
  );
}

export default function PredictForm({ onSubmit, loading }) {
  const [form, setForm] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});

  const touch = (field) =>
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));

  const handleNumberChange = (field, value) => {
    touch(field);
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

  const applyValues = (values) => {
    setForm(values);
    setTouched({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  const bmi = liveBmi(form);
  const map = liveMap(form);

  const numberField = (field, label, hint, step = "1") => {
    const problem = touched[field] ? problemFor(field, form) : "";
    return (
      <div className="form-field">
        <label htmlFor={field}>{label}</label>
        <input
          id={field}
          type="number"
          className={`pixel-input ${problem ? "is-invalid" : ""}`.trim()}
          min={RANGES[field].min}
          max={RANGES[field].max}
          step={step}
          required
          value={form[field]}
          aria-invalid={problem ? "true" : "false"}
          aria-describedby={`${field}-hint`}
          onChange={(e) => handleNumberChange(field, e.target.value)}
          onBlur={() => touch(field)}
        />
        <span
          id={`${field}-hint`}
          className={`form-hint ${problem ? "is-error" : ""}`.trim()}
        >
          {problem && <PixelWarn size={16} />}
          {problem || hint}
        </span>
      </div>
    );
  };

  const toggle = (field, label) => (
    <div className="form-field">
      <span id={`label-${field}`} className="toggle-label">
        {label}
      </span>
      <div className="pill-switch-row">
        <button
          type="button"
          role="switch"
          aria-checked={form[field] === 1}
          aria-labelledby={`label-${field}`}
          className={`pill-switch ${form[field] === 1 ? "is-on" : ""}`}
          onClick={() => handleToggleChange(field)}
        >
          <span className="pill-switch-knob" />
        </button>
        <span className="pill-switch-text">
          {form[field] === 1 ? "YES" : "NO"}
        </span>
      </div>
    </div>
  );

  return (
    <PixelCard>
      <form onSubmit={handleSubmit}>
        <div className="samples-row">
          <span className="samples-label">Quick samples</span>
          <div className="samples-buttons">
            {SAMPLES.map((sample) => (
              <button
                key={sample.key}
                type="button"
                className={`chip-btn chip-${sample.key}`}
                onClick={() => applyValues(sample.values)}
              >
                {sample.label}
              </button>
            ))}
            <button
              type="button"
              className="chip-btn"
              onClick={() => applyValues(INITIAL_VALUES)}
            >
              Reset
            </button>
          </div>
          <p className="samples-note">
            Fills the form with a made-up person so you can see each result
            colour.
          </p>
        </div>

        <section className="form-section" aria-label="Body measurements">
          <SectionTitle icon={PixelPerson}>BODY</SectionTitle>
          <div className="form-grid">
            {numberField(
              "age_years",
              "Age (Years)",
              "Allowed range: 30 to 65 years",
            )}

            <div className="form-field">
              <label htmlFor="gender">Biological Sex</label>
              <select
                id="gender"
                className="pixel-select"
                value={form.gender}
                onChange={(e) => handleSelectChange("gender", e.target.value)}
              >
                <option value={1}>Female</option>
                <option value={2}>Male</option>
              </select>
            </div>

            {numberField(
              "height_cm",
              "Height (cm)",
              "Allowed range: 140 to 210 cm",
            )}
            {numberField(
              "weight_kg",
              "Weight (kg)",
              "Allowed range: 40 to 150 kg",
              "0.5",
            )}
          </div>
          <div className="live-row">
            <span
              className="live-chip"
              title="Calculated from height and weight"
            >
              BMI <strong>{bmi ? bmi.toFixed(1) : "–"}</strong>
            </span>
          </div>
        </section>

        <section className="form-section" aria-label="Blood pressure">
          <SectionTitle icon={PixelECG}>BLOOD PRESSURE</SectionTitle>
          <div className="form-grid">
            {numberField(
              "ap_hi",
              "Systolic BP (ap_hi)",
              "Upper number (90–200 mmHg, must exceed diastolic)",
            )}
            {numberField(
              "ap_lo",
              "Diastolic BP (ap_lo)",
              "Lower number (60–120 mmHg)",
            )}
          </div>
          <div className="live-row">
            <span
              className="live-chip chip-live-teal"
              title="Mean arterial pressure, calculated from both numbers"
            >
              MAP <strong>{map ? map.toFixed(1) : "–"}</strong>
            </span>
          </div>
        </section>

        <section className="form-section" aria-label="Blood markers">
          <SectionTitle icon={PixelDrop}>BLOOD MARKERS</SectionTitle>
          <div className="form-grid">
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
        </section>

        <section className="form-section" aria-label="Lifestyle">
          <SectionTitle icon={PixelBolt}>LIFESTYLE</SectionTitle>
          <div className="toggles-grid">
            {toggle("smoke", "Smoking")}
            {toggle("alco", "Alcohol Intake")}
            {toggle("active", "Physically Active")}
          </div>
        </section>

        <div className="form-submit-row">
          <button
            type="submit"
            className="pixel-btn pixel-btn-lg"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="btn-loader" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                SCANNING...
              </>
            ) : (
              "RUN PREDICTION"
            )}
          </button>
        </div>
      </form>
    </PixelCard>
  );
}
