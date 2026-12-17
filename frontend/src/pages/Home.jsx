import React from "react";
import { Link } from "react-router-dom";
import PixelCard from "../components/PixelCard";
import Accordion from "../components/Accordion";
import EcgMonitor from "../components/EcgMonitor";
import { useCountUp, useInView } from "../hooks";
import {
  PixelHeart,
  PixelECG,
  PixelPill,
  PixelChart,
  PixelShield,
  PixelStar,
  PixelDiamond,
  PixelPerson,
  PixelBolt,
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
    value: 72,
    format: (n) => `~${Math.round(n)}%`,
    color: "var(--yellow)",
    Icon: PixelChart,
  },
  {
    label: "ROC-AUC",
    value: 0.78,
    format: (n) => `~${n.toFixed(2)}`,
    color: "var(--green)",
    Icon: PixelECG,
  },
  {
    label: "Rows",
    value: 70000,
    format: (n) => Math.round(n).toLocaleString("en-US"),
    color: "var(--blue)",
    Icon: PixelShield,
  },
  {
    label: "Models",
    value: 4,
    format: (n) => String(Math.round(n)),
    color: "var(--red)",
    Icon: PixelHeart,
  },
];

const STEPS = [
  {
    num: "01",
    title: "Enter your data",
    desc: "Input age, height, weight, blood pressure, and basic lifestyle markers.",
    bg: "var(--yellow)",
    Icon: PixelPerson,
  },
  {
    num: "02",
    title: "Cleaned & binned",
    desc: "Backend computes BMI and MAP, then discretizes features into exact model bins.",
    bg: "var(--teal)",
    Icon: PixelChart,
  },
  {
    num: "03",
    title: "XGBoost predicts",
    desc: "Our trained XGBoost classifier evaluates the 9 binned features in milliseconds.",
    bg: "var(--purple)",
    Icon: PixelBolt,
  },
  {
    num: "04",
    title: "See probability",
    desc: "Inspect your estimated risk bar, derived vitals, and model benchmarks.",
    bg: "var(--coral)",
    Icon: PixelHeart,
  },
];

// Splits text into letters that drop in one after another (the page-load moment).
function BootText({ text, offset = 0 }) {
  return text.split("").map((ch, i) => (
    <span
      key={`${ch}-${i}`}
      className="boot-char"
      style={{ "--i": offset + i }}
      aria-hidden="true"
    >
      {ch}
    </span>
  ));
}

function StatBar({ stat, index }) {
  const [ref, inView] = useInView();
  const value = useCountUp(stat.value, { start: inView });
  const { Icon } = stat;

  return (
    <div
      ref={ref}
      className={`stat-bar reveal ${inView ? "is-in" : ""}`}
      style={{ backgroundColor: stat.color, "--i": index }}
    >
      <div className="stat-bar-left">
        <div className="stat-icon-box">
          <Icon size={28} />
        </div>
        <span className="stat-label">{stat.label}</span>
      </div>
      <span className="stat-count-badge">{stat.format(value)}</span>
    </div>
  );
}

function StepCard({ step, index }) {
  const [ref, inView] = useInView(0.2);
  const { Icon } = step;

  return (
    <div
      ref={ref}
      className={`step-card reveal ${inView ? "is-in" : ""}`}
      style={{ backgroundColor: step.bg, "--i": index }}
    >
      <div className="step-top">
        <span className="step-num">STEP {step.num}</span>
        <span className="step-icon">
          <Icon size={26} />
        </span>
      </div>
      <h3 style={{ fontSize: "0.76rem", marginBottom: "var(--space-2)" }}>
        {step.title}
      </h3>
      <p style={{ margin: 0 }}>{step.desc}</p>
    </div>
  );
}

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
        <span className="confetti-shape" style={{ top: "44%", left: "34px" }}>
          <PixelDiamond size={20} color="#FF5A5F" />
        </span>
        <span className="confetti-shape" style={{ top: "40%", right: "40px" }}>
          <PixelStar size={22} color="#9B7BEA" />
        </span>

        <div className="hero-badge-row" aria-hidden="true">
          <span className="color-dot" style={{ backgroundColor: "var(--coral)" }} />
          <span className="color-dot" style={{ backgroundColor: "var(--purple)" }} />
          <span className="color-dot" style={{ backgroundColor: "var(--teal)" }} />
          <span className="color-dot" style={{ backgroundColor: "var(--yellow)" }} />
          <span className="color-dot" style={{ backgroundColor: "var(--orange)" }} />
        </div>

        <h1 className="hero-title" aria-label="PIXEL HEART">
          <span>
            <BootText text="PIXEL" />
          </span>
          <span className="hero-sticker">
            <BootText text="HEART" offset={5} />
          </span>
        </h1>

        <p className="hero-tagline">
          Honest, leakage-free cardiovascular risk prediction powered by
          XGBoost.
          <span className="cursor-blink" aria-hidden="true" />
        </p>

        <div className="hero-actions">
          <Link to="/predict" className="pixel-btn pixel-btn-lg">
            Try the predictor
          </Link>
          <Link to="/results" className="pixel-btn pixel-btn-white">
            See paper vs ours
          </Link>
        </div>

        <div className="hero-monitor">
          <EcgMonitor />
        </div>

        <div className="showcase-grid">
          <div className="showcase-item" style={{ backgroundColor: "var(--panel-pink)" }}>
            <PixelHeart size={46} className="icon-beat" />
            <span className="showcase-label">VITALS</span>
          </div>
          <div className="showcase-item" style={{ backgroundColor: "var(--bg-cream)" }}>
            <PixelECG size={46} />
            <span className="showcase-label">MAP / BP</span>
          </div>
          <div className="showcase-item" style={{ backgroundColor: "var(--yellow)" }}>
            <PixelPill size={46} />
            <span className="showcase-label">MARKERS</span>
          </div>
          <div className="showcase-item" style={{ backgroundColor: "var(--teal)" }}>
            <PixelChart size={46} />
            <span className="showcase-label">72% ACC</span>
          </div>
          <div className="showcase-item" style={{ backgroundColor: "var(--purple)" }}>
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
          {STATS_BARS.map((stat, idx) => (
            <StatBar key={stat.label} stat={stat} index={idx} />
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
            <PixelHeart size={96} className="icon-beat" />
            <div className="roc-pill pixel-font">ROC-AUC ~0.78</div>
          </PixelCard>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="home-section">
        <h2 className="section-title">
          HOW IT <span className="section-title-highlight">WORKS</span>
        </h2>
        <div className="steps-grid">
          {STEPS.map((step, idx) => (
            <StepCard key={step.num} step={step} index={idx} />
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
      <section className="home-section">
        <div className="cta-panel">
          <span className="confetti-shape cta-star-a">
            <PixelStar size={24} color="#FF5A5F" />
          </span>
          <span className="confetti-shape cta-star-b">
            <PixelDiamond size={22} color="#9B7BEA" />
          </span>
          <h2 className="section-title" style={{ marginBottom: "var(--space-3)" }}>
            READY TO <span className="section-title-highlight">TRY IT?</span>
          </h2>
          <p className="cta-text">
            Enter a few measurements, or load a sample person, and see what the
            model estimates.
          </p>
          <Link to="/predict" className="pixel-btn pixel-btn-lg">
            Try the predictor
          </Link>
        </div>
      </section>
    </div>
  );
}
