# Pixel Heart: Heart Disease Prediction (Replication and Demo)

An attempt to replicate the paper **"Effective Heart Disease Prediction Using Machine Learning Techniques"** (Bhatt et al., *Algorithms* 2023, 16, 88), plus a small web demo of the resulting model.

- **Research part:** a full, leakage-free reproduction of the paper's pipeline (outlier removal, binning, k-modes clustering, four classifiers, grid-search tuning) with an ablation study.
- **Demo part:** a FastAPI backend that serves the trained XGBoost model and a React (Vite) frontend with a pixel / neo-brutalist theme.

> **Educational demo, not medical advice.** The model is about 72% accurate.

---

## Key findings

The paper reports about 87% accuracy and 0.95 AUC on the Kaggle Cardiovascular Disease dataset (70,000 rows). When we followed the method without data leakage, **we could not reproduce that.**

| Model | Paper (tuned acc.) | Ours, with Cluster | Ours, no Cluster |
|---|---|---|---|
| Decision Tree | 86.37% | 71.74% | 71.74% |
| Random Forest | 87.05% | 71.97% | 71.94% |
| XGBoost | 86.87% | 72.13% | 72.11% |
| MLP | 87.28% | 72.04% | 72.16% |

- Test accuracy is about 72% and ROC-AUC is about 0.78 (the paper reports 0.94 to 0.95).
- The k-modes `Cluster` feature changes accuracy by about 0.1 points at most, so it adds nothing once it is built without the label.
- **Likely cause of the paper's 87%:** a diagnostic run that clusters the data with the `cardio` label included (a form of target leakage) lifts untuned accuracy to about 83 to 85%. The paper itself says it never evaluated on a held-out test set.
- Our result agrees with the other studies on this dataset that the paper lists in its own related-work table (about 70 to 75%).

---

## Project structure

```
heart-disease-ml-project/
├── api/
│   └── main.py                  # FastAPI app (loads the model, serves predictions and results)
├── frontend/                    # React (Vite) web app
├── models/
│   └── model.joblib             # tuned no-Cluster XGBoost used by the API
├── src/
│   ├── 01_full_pipeline.ipynb   # EDA, cleaning, features, k-modes, baselines, tuning (with Cluster)
│   ├── 02_no_cluster_ablation.ipynb  # same without Cluster + comparison with the paper
│   ├── features.py              # preprocessing shared by the API (same bins as training)
│   └── result/                  # saved tables, figures and best parameters
├── pyproject.toml               # Python dependencies (managed with uv)
├── uv.lock
└── README.md
```

---

## Prerequisites

- [uv](https://docs.astral.sh/uv/) (Python package and environment manager). uv installs the Python version pinned in `.python-version` for you.
- [Node.js](https://nodejs.org/) 18 or newer, with npm (for the frontend)
- Git

---

## Setup

### 1. Clone and install Python dependencies

```powershell
git clone https://github.com/Anoopgit-hub/heart-disease-ml-project.git
cd heart-disease-ml-project
uv sync
```

`uv sync` creates the `.venv` folder and installs everything from `pyproject.toml` and `uv.lock`.

### 2. Run the API (backend)

```powershell
uv run uvicorn api.main:app --reload
```

- API: http://localhost:8000
- Interactive docs: http://localhost:8000/docs

### 3. Run the frontend

Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. The frontend calls the API at `http://localhost:8000` by default. To point it somewhere else, create `frontend/.env` containing:

```
VITE_API_URL=http://localhost:8000
```

### 4. Check that it works

On the **Predict** page, enter this example and press *Run prediction*:

| Field | Value |
|---|---|
| Age | 52 |
| Sex | Male |
| Height / Weight | 170 cm / 80 kg |
| Blood pressure | 130 / 85 |
| Cholesterol | Above normal |
| Glucose | Normal |
| Smoking / Alcohol | No / No |
| Physically active | Yes |

Expected result: BMI 27.68 (bin 2), MAP 100 (bin 3), age bin 4, probability about **77.9%**, "higher risk". If you get different numbers, the preprocessing in `src/features.py` no longer matches the training notebook.

---

## Reproducing the experiments

The notebooks need the Kaggle dataset, which is not stored in this repo.

1. Download **Cardiovascular Disease dataset** (by *sulianova*) from Kaggle and save it as `cardio_train.csv` next to the notebooks (in `src/`). The file is semicolon-separated.
2. Open the notebooks in VS Code, or run `uv run jupyter lab` if you prefer Jupyter, and select the `.venv` kernel.
3. Run them **in order**:
   1. `01_full_pipeline.ipynb`: cleaning, features, k-modes, baselines, tuning and evaluation with the `Cluster` feature. Saves its outputs to `result/`.
   2. `02_no_cluster_ablation.ipynb`: repeats tuning and evaluation without `Cluster`, builds the paper-vs-ours comparison, and includes a labelled diagnostic cell that reproduces the suspected leakage. It reads the files saved by notebook 1.

Tips:
- Each notebook takes roughly 5 to 10 minutes with the full grids. Set `QUICK = True` in the config cell (or the environment variable `QUICK=1`) for a tiny-grid test run.
- To refresh the served model, add a cell at the end of notebook 2 that runs `joblib.dump(tuned_nc_models["XGBoost"], "../models/model.joblib")`. Use the same environment (`uv.lock`) for the API, because the scikit-learn and XGBoost versions must match.

### Method summary

1. Remove outliers outside the 2.5th to 97.5th percentile of `ap_hi`, `ap_lo`, `height` and `weight` (61,094 rows kept, versus 57,155 in the paper; their filter is under-specified).
2. Derive `age_years`, BMI and mean arterial pressure (MAP), then bin age (5-year bins), BMI (WHO classes) and MAP (10-unit bins).
3. Split 80/20 (stratified), then fit k-modes (k = 2, separately for each gender) on the **training features only**.
4. Train a Decision Tree, Random Forest, XGBoost and MLP. Tune each with 5-fold `GridSearchCV` on the training set only, and evaluate once on the test set.
5. Repeat without `Cluster` and compare with the paper's Table 5.

---

## API endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/health` | Health check |
| POST | `/predict` | Takes the raw measurements and returns the probability, a label, BMI, MAP and the binned features |
| GET | `/results` | Paper-vs-ours comparison table (from `src/result/final_comparison.csv`) |
| GET | `/figures/...` | Result figures (ROC curves, confusion matrices, and so on) |

See http://localhost:8000/docs for the exact request and response format and the accepted input ranges.

---

## Tech stack

- **Modeling:** Python, pandas, scikit-learn, XGBoost, kmodes, matplotlib, seaborn
- **Backend:** FastAPI, Uvicorn, joblib
- **Frontend:** React, Vite, React Router, plain CSS
- **Tooling:** uv, Jupyter notebooks

---

## Deployment (optional)

- **Backend:** deploy the repo root to a Python host such as Render or Railway. The API needs `models/model.joblib` and `src/result/` in the repo. Set the allowed CORS origins to your frontend's address.
- **Frontend:** deploy the `frontend/` folder to Vercel or Netlify. Set the environment variable `VITE_API_URL` to your deployed API address, otherwise the site calls `localhost`.

---

## Troubleshooting

- **`uv sync` fails with "Expected a Python module at src/..."**: add this to `pyproject.toml` so uv does not try to build the project as a package:
  ```toml
  [tool.uv]
  package = false
  ```
- **The frontend shows a network or CORS error**: make sure the API is running on port 8000 and that `VITE_API_URL` matches it.
- **The API crashes while loading the model**: run it inside the project's uv environment so the scikit-learn and XGBoost versions match the ones the model was saved with.
- **Notebook says files are missing in `result/`**: run `01_full_pipeline.ipynb` before `02_no_cluster_ablation.ipynb`.

---

## Reference

Bhatt, C.M.; Patel, P.; Ghetia, T.; Mazzeo, P.L. *Effective Heart Disease Prediction Using Machine Learning Techniques.* Algorithms 2023, 16, 88. https://doi.org/10.3390/a16020088

Dataset: Kaggle, *Cardiovascular Disease dataset* (sulianova).

---

## Disclaimer

This project is for learning and demonstration only. It is not a medical device and must not be used to make health decisions.