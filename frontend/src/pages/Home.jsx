import React from "react";
import { Link } from "react-router-dom";
import PixelCard from "../components/PixelCard";
import Accordion from "../components/Accordion";
import {
  PixelHeart,
  PixelECG,
  PixelPill,
  PixelChart,
  PixelShield,
  PixelStar,
  PixelDiamond,
} from "../components/PixelIcons";

const FAQ_ITEMS = [
  {
    question: "How accurate is it?",
    answer:
      "About 72% accuracy (ROC-AUC ~0.78) on held-out test data using a leak-free scikit-learn + XGBoost pipeline.",
  },
  {
    question: "Is this medical advice?",
    answer:
      "No. This is an educational demo built to illustrate tabular ML preprocessing and honest benchmarking—never use it for clinical decisions.",
  },
  {
    question: "Which dataset?",
    answer:
      "The Kaggle Cardiovascular Disease dataset containing 70,000 patient records with vitals, blood markers, and lifestyle indicators.",
  },
  {
    question: "Why not the paper's 87%?",
    answer:
      "We could not reproduce the claimed 87% accuracy; the jump likely came from label leakage during the paper’s clustering step prior to train/test splitting.",
  },
];

const STATS_BARS = [
  {
    label: "Accuracy",
    badge: "~72%",
    color: "var(--yellow)",
    Icon: PixelChart,
  },
  { label: "ROC-AUC", badge: "~0.78", color: "var(--green)", Icon: PixelECG },
  { label: "Rows", badge: "70,000", color: "var(--blue)", Icon: PixelShield },
  { label: "Models", badge: "4", color: "var(--red)", Icon: PixelHeart },
];

const STEPS = [
  {
    num: "01",
    title: "Enter your data",
    desc: "Input age, height, weight, blood pressure, and basic lifestyle markers.",
    bg: "var(--yellow)",
  },
  {
    num: "02",
    title: "Cleaned & binned",
    desc: "Backend computes BMI and MAP, then discretizes features into exact model bins.",
    bg: "var(--teal)",
  },
  {
    num: "03",
    title: "XGBoost predicts",
    desc: "Our trained XGBoost classifier evaluates the 9 binned features in milliseconds.",
    bg: "var(--purple)",
  },
  {
    num: "04",
    title: "See probability",
    desc: "Inspect your estimated risk bar, derived vitals, and model benchmarks.",
    bg: "var(--coral)",
  },
];

export default function Home() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="hero-panel">
        <span className="confetti-shape" style={{ top: "22px", left: "28px" }}>
          <PixelStar size={26} color="#FFD23F" />
        </span>
        <span className="confetti-shape" style={{ top: "30px", right: "34px" }}>
          <PixelDiamond size={24} color="#2EC4B6" />
        </span>
        <span
          className="confetti-shape"
          style={{ bottom: "156px", left: "42px" }}
        >
          <PixelDiamond size={20} color="#FF5A5F" />
        </span>
        <span
          className="confetti-shape"
          style={{ bottom: "164px", right: "48px" }}
        >
          <PixelStar size={22} color="#9B7BEA" />
        </span>

        <div className="hero-badge-row" aria-hidden="true">
          <span
            className="color-dot"
            style={{ backgroundColor: "var(--coral)" }}
          />
          <span
            className="color-dot"
            style={{ backgroundColor: "var(--purple)" }}
          />
          <span
            className="color-dot"
            style={{ backgroundColor: "var(--teal)" }}
          />
          <span
            className="color-dot"
            style={{ backgroundColor: "var(--yellow)" }}
          />
          <span
            className="color-dot"
            style={{ backgroundColor: "var(--orange)" }}
          />
        </div>

        <h1 className="hero-title">
          <span>PIXEL</span>
          <span className="hero-sticker">HEART</span>
        </h1>

        <p className="hero-tagline">
          Honest, leakage-free cardiovascular risk prediction powered by
          XGBoost.
          <span className="cursor-blink" aria-hidden="true" />
        </p>

        <Link to="/predict" className="pixel-btn pixel-btn-lg">
          Try the predictor
        </Link>

        <div className="showcase-grid">
          <div
            className="showcase-item"
            style={{ backgroundColor: "var(--panel-pink)" }}
          >
            <PixelHeart size={46} className="icon-bounce" />
            <span className="showcase-label">VITALS</span>
          </div>
          <div
            className="showcase-item"
            style={{ backgroundColor: "var(--bg-cream)" }}
          >
            <PixelECG size={46} />
            <span className="showcase-label">MAP / BP</span>
          </div>
          <div
            className="showcase-item"
            style={{ backgroundColor: "var(--yellow)" }}
          >
            <PixelPill size={46} />
            <span className="showcase-label">MARKERS</span>
          </div>
          <div
            className="showcase-item"
            style={{ backgroundColor: "var(--teal)" }}
          >
            <PixelChart size={46} />
            <span className="showcase-label">72% ACC</span>
          </div>
          <div
            className="showcase-item"
            style={{ backgroundColor: "var(--purple)" }}
          >
            <PixelShield size={46} />
            <span className="showcase-label">NO LEAKAGE</span>
          </div>
        </div>
      </section>

      {/* CHUNKY PIXEL STATS STACK */}
      <section className="home-section">
        <h2 className="section-title">
          MODEL <span className="section-title-highlight">STATS</span>
        </h2>
        <div className="stats-stack">
          {STATS_BARS.map(({ label, badge, color, Icon }) => (
            <div
              key={label}
              className="stat-bar"
              style={{ backgroundColor: color }}
            >
              <div className="stat-bar-left">
                <div className="stat-icon-box">
                  <Icon size={28} />
                </div>
                <span className="stat-label">{label}</span>
              </div>
              <span className="stat-count-badge">{badge}</span>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT IS THIS SECTION */}
      <section className="home-section">
        <div className="pink-panel split-grid">
          <div>
            <h2
              className="section-title"
              style={{ textAlign: "left", marginBottom: "var(--space-3)" }}
            >
              WHAT IS{" "}
              <span className="section-title-highlight">PIXEL HEART?</span>
            </h2>
            <p>
              Pixel Heart is an interactive machine learning demo built on the
              70,000-row Kaggle Cardiovascular Disease dataset. Instead of
              chasing inflated numbers, it demonstrates strict, reproducible
              feature engineering (BMI and Mean Arterial Pressure binning) fed
              into a tuned XGBoost model.
            </p>
            <p style={{ fontWeight: 700, marginBottom: 0 }}>
              Educational demo, not medical advice.
            </p>
          </div>
          <PixelCard style={{ textAlign: "center" }}>
            <PixelHeart size={96} className="icon-bounce" />
            <div
              className="pixel-font"
              style={{
                fontSize: "0.68rem",
                marginTop: "var(--space-3)",
                backgroundColor: "var(--yellow)",
                border: "var(--border-main)",
                borderRadius: "999px",
                padding: "var(--space-2) var(--space-3)",
                display: "inline-block",
              }}
            >
              ROC-AUC ~0.78
            </div>
          </PixelCard>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="home-section">
        <h2 className="section-title">
          HOW IT <span className="section-title-highlight">WORKS</span>
        </h2>
        <div className="steps-grid">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="step-card"
              style={{ backgroundColor: step.bg }}
            >
              <span className="step-num">STEP {step.num}</span>
              <h3
                style={{ fontSize: "0.76rem", marginBottom: "var(--space-2)" }}
              >
                {step.title}
              </h3>
              <p style={{ margin: 0 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="home-section">
        <h2 className="section-title">
          FAQ <span className="section-title-highlight">QUESTIONS</span>
        </h2>
        <Accordion items={FAQ_ITEMS} />
      </section>

      {/* CTA */}
      <section className="home-section" style={{ textAlign: "center" }}>
        <Link to="/predict" className="pixel-btn pixel-btn-lg">
          Try the predictor
        </Link>
      </section>
    </div>
  );
}
