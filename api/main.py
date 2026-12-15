import os
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Literal

import joblib
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field, model_validator

from src.features import build_features, compute_metrics

# Resolve project root paths cleanly regardless of working directory
ROOT_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = ROOT_DIR / "models" / "model.joblib"
RESULT_DIR = ROOT_DIR / "src" / "result"
CSV_PATH = RESULT_DIR / "final_comparison.csv"

ml_models = {}


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Load the XGBoost model once at startup."""
    if not MODEL_PATH.exists():
        raise RuntimeError(f"Model file not found at {MODEL_PATH}")
    ml_models["xgb"] = joblib.load(MODEL_PATH)
    yield
    ml_models.clear()


app = FastAPI(title="Pixel Heart API", lifespan=lifespan)

# Configurable CORS origins (comma-separated in env var)
raw_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173")
allowed_origins = [origin.strip() for origin in raw_origins.split(",") if origin.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static figures directory
RESULT_DIR.mkdir(parents=True, exist_ok=True)
app.mount("/figures", StaticFiles(directory=str(RESULT_DIR)), name="figures")


class PatientInput(BaseModel):
    age_years: float = Field(..., ge=30, le=65, description="Age in years (30-65)")
    gender: Literal[1, 2] = Field(..., description="1 = female, 2 = male")
    height_cm: float = Field(..., ge=140, le=210, description="Height in cm (140-210)")
    weight_kg: float = Field(..., ge=40, le=150, description="Weight in kg (40-150)")
    ap_hi: int = Field(..., ge=90, le=200, description="Systolic blood pressure (90-200)")
    ap_lo: int = Field(..., ge=60, le=120, description="Diastolic blood pressure (60-120)")
    cholesterol: Literal[1, 2, 3] = Field(..., description="1: normal, 2: above normal, 3: well above normal")
    gluc: Literal[1, 2, 3] = Field(..., description="1: normal, 2: above normal, 3: well above normal")
    smoke: Literal[0, 1] = Field(..., description="0 = no, 1 = yes")
    alco: Literal[0, 1] = Field(..., description="0 = no, 1 = yes")
    active: Literal[0, 1] = Field(..., description="0 = no, 1 = yes")

    @model_validator(mode="after")
    def check_blood_pressure(self):
        if self.ap_hi <= self.ap_lo:
            raise ValueError("Systolic blood pressure (ap_hi) must be greater than diastolic (ap_lo).")
        return self


@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.post("/predict")
def predict(payload: PatientInput):
    model = ml_models.get("xgb")
    if model is None:
        raise HTTPException(status_code=503, detail="Model not loaded.")

    raw_dict = payload.model_dump()
    bmi, map_val = compute_metrics(raw_dict)
    features_df = build_features(raw_dict)

    # Predict positive class (cardio == 1) probability
    prob = float(model.predict_proba(features_df)[0, 1])
    label = "higher risk" if prob >= 0.5 else "lower risk"

    return {
        "probability": round(prob, 4),
        "label": label,
        "bmi": round(bmi, 2),
        "map": round(map_val, 2),
        "features": features_df.iloc[0].to_dict(),
    }


@app.get("/results")
def get_results():
    if not CSV_PATH.exists():
        raise HTTPException(status_code=404, detail="final_comparison.csv not found.")
    df = pd.read_csv(CSV_PATH)
    # Cast to object dtype first so pandas doesn't coerce None back to float NaN
    df = df.astype(object).where(pd.notnull(df), None)
    return df.to_dict(orient="records")