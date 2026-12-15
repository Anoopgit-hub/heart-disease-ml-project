import numpy as np
import pandas as pd

FEATURE_COLUMNS = [
    "gender",
    "age_bin",
    "BMI_class",
    "MAP_class",
    "cholesterol",
    "gluc",
    "smoke",
    "alco",
    "active",
]


def compute_metrics(raw: dict) -> tuple[float, float]:
    """Compute BMI and Mean Arterial Pressure (MAP) from raw inputs."""
    height_m = raw["height_cm"] / 100.0
    bmi = raw["weight_kg"] / (height_m ** 2)
    map_val = (2 * raw["ap_lo"] + raw["ap_hi"]) / 3.0
    return float(bmi), float(map_val)


def build_features(raw: dict) -> pd.DataFrame:
    """
    Convert a single raw patient dictionary into a 1-row DataFrame
    matching the exact preprocessing and column order used during training.
    """
    bmi, map_val = compute_metrics(raw)

    # 1. age_bin: edges [29, 35, 40, 45, 50, 55, 60, 66], labels 0..6, right=True
    # Clip below 30 to 29.5 (falls in bin 0) and above 65 to 65.5 (falls in bin 6)
    clipped_age = float(np.clip(raw["age_years"], 29.5, 65.5))
    age_bin = int(
        pd.cut(
            [clipped_age],
            bins=[29, 35, 40, 45, 50, 55, 60, 66],
            labels=[0, 1, 2, 3, 4, 5, 6],
            right=True,
        )[0]
    )

    # 2. BMI_class: edges [0, 18.5, 25, 30, 35, 40, 100], labels 0..5, right=False
    # Clip out-of-range values to [0.0, 99.99] so right=False assigns nearest bin
    clipped_bmi = float(np.clip(bmi, 0.0, 99.99))
    bmi_class = int(
        pd.cut(
            [clipped_bmi],
            bins=[0, 18.5, 25, 30, 35, 40, 100],
            labels=[0, 1, 2, 3, 4, 5],
            right=False,
        )[0]
    )

    # 3. MAP_class: edges [70, 80, 90, 100, 110, 120, 130], labels 0..5, right=False
    # MAP < 70 -> class 0, MAP >= 130 -> class 5
    clipped_map = float(np.clip(map_val, 70.0, 129.99))
    map_class = int(
        pd.cut(
            [clipped_map],
            bins=[70, 80, 90, 100, 110, 120, 130],
            labels=[0, 1, 2, 3, 4, 5],
            right=False,
        )[0]
    )

    row = {
        "gender": int(raw["gender"]),
        "age_bin": age_bin,
        "BMI_class": bmi_class,
        "MAP_class": map_class,
        "cholesterol": int(raw["cholesterol"]),
        "gluc": int(raw["gluc"]),
        "smoke": int(raw["smoke"]),
        "alco": int(raw["alco"]),
        "active": int(raw["active"]),
    }

    return pd.DataFrame([row], columns=FEATURE_COLUMNS)