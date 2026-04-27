# Stock Market Analytics Dashboard

<p align="left">
  <img alt="Python" src="https://img.shields.io/badge/Python-Data%20Engine-3776AB?logo=python&logoColor=white" />
  <img alt="FastAPI" src="https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi&logoColor=white" />
  <img alt="React" src="https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black" />
  <img alt="TailwindCSS" src="https://img.shields.io/badge/TailwindCSS-UI-06B6D4?logo=tailwindcss&logoColor=white" />
  <img alt="Tests" src="https://img.shields.io/badge/Tests-Pytest-0A9EDC?logo=pytest&logoColor=white" />
</p>

A portfolio-ready full-stack stock analytics app that blends **data analysis**, **business storytelling**, and **product-quality UI**.

It goes beyond quote tracking by calculating metrics in Python, generating executive-style insights, and exporting a shareable PDF report for each ticker.

---

## Why This Project Stands Out

- **Analyst-first insights:** transforms market data into business-facing explanations and impact statements.
- **Quant + narrative:** combines statistical indicators with plain-language interpretation.
- **End-to-end engineering:** includes data ingestion, analytics engine, API design, frontend UX, and tests.
- **Portfolio polish:** key insight cards, methodology page, and exportable PDF reports.

---

## Product Walkthrough Visual

```mermaid
journey
    title Typical Analyst Workflow
    section Discover
      Search ticker and load market data: 5: Analyst
      Scan key price and valuation metrics: 4: Analyst
    section Analyze
      Review volatility/trend/moving averages: 5: Analyst
      Read business-style key insights: 5: Analyst
    section Decide
      Compare against watchlist symbols: 4: Analyst
      Export PDF for stakeholder sharing: 5: Analyst
    section Explain
      Open methodology and KPI definitions: 5: Analyst
```

---

## Feature Highlights

### Market Tracking
- Search ticker symbols (e.g. `AAPL`, `TSLA`, `MSFT`)
- Current price, daily absolute change, and daily percent change
- Company metadata: market cap, volume, P/E ratio
- Time filters: `1D`, `5D`, `1M`, `6M`, `1Y`

### Analytics Engine (Python)
- Daily returns
- Volatility (standard deviation of returns)
- Moving averages (`MA20`, `MA50`)
- Trend classification (`uptrend`, `downtrend`, `sideways`)
- Optional prediction: linear regression next-close estimate

### Insights Engine
- Narrative insights for quick interpretation
- Structured **Key Insights** cards with:
  - title
  - explanation
  - business impact
  - signal (`positive` / `negative` / `neutral`)
  - confidence (`high` / `medium` / `low`)

### Portfolio UX
- Watchlist persistence (localStorage)
- Quick compare view for multiple watchlist symbols
- Always-dark high-contrast visual theme
- Methodology page (assumptions + KPI definitions)
- PDF export report per ticker/time window

---

## Architecture Visual

```mermaid
flowchart LR
    A[React Dashboard] -->|HTTP /api| B[FastAPI Service]
    B --> C[Data Fetch Layer]
    C --> D[(Yahoo Finance via yfinance)]
    B --> E[Analytics Engine<br/>pandas + numpy + scikit-learn]
    E --> F[Insights Engine]
    F --> B
    B --> G[PDF Report Builder]
    A --> H[LocalStorage<br/>Watchlist + UI Preferences]
```

### Backend Modules
- `backend/app/main.py` - routes and orchestration
- `backend/app/services/data_fetcher.py` - market data ingestion/normalization
- `backend/app/services/analytics.py` - metric calculations
- `backend/app/services/insights.py` - narrative + key insights generation
- `backend/app/services/report.py` - PDF report export
- `backend/app/models/schemas.py` - API contracts

### Frontend Modules
- `frontend/src/App.jsx` - main dashboard composition + view switching
- `frontend/src/services/api.js` - API client and report download
- `frontend/src/components/KeyInsightsPanel.jsx` - business insight cards
- `frontend/src/components/MethodologyPage.jsx` - assumptions and KPI guide
- `frontend/src/components/*` - charting, metrics, watchlist, compare

---

## API Reference

### Get Stock Analytics
- `GET /api/stock/{ticker}?period=1M`

### Download Insight Report (PDF)
- `GET /api/stock/{ticker}/report?period=1M`

### Health Check
- `GET /health`

### Allowed `period` values
- `1D`, `5D`, `1M`, `6M`, `1Y`

### Sample response (truncated)
```json
{
  "summary": {
    "ticker": "AAPL",
    "company_name": "Apple Inc.",
    "current_price": 266.67
  },
  "metrics": {
    "daily_return_mean": 0.361,
    "volatility": 1.659,
    "moving_average_20": 262.29,
    "trend": "uptrend"
  },
  "key_insights": [
    {
      "title": "Balanced volatility regime",
      "signal": "neutral",
      "confidence": "medium"
    }
  ]
}
```

---

## Methodology Snapshot

### Data Assumptions
- Market data is sourced from Yahoo Finance via `yfinance`.
- Indicators are computed from available close-price history in the selected window.
- Lower-history windows may limit long-lookback indicators (e.g., `MA50`).
- Prediction values are directional context, not financial advice.

### KPI Definitions
- **Avg Daily Return:** mean of daily close-to-close percentage returns.
- **Volatility:** standard deviation of daily returns.
- **MA20 / MA50:** rolling average close price over 20 / 50 sessions.
- **Trend:** 20-session directional classification using threshold logic.
- **Predicted Next Close:** linear regression estimate from recent close trajectory.

---

## Local Development

### 1) Backend
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8001
```

### 2) Frontend
```bash
cd frontend
npm install
npm run dev -- --host 127.0.0.1 --port 5174
```

Then open:
- Frontend: `http://127.0.0.1:5174`
- Backend: `http://127.0.0.1:8001`

---

## Testing

```bash
cd backend
source .venv/bin/activate
python -m pytest -q
```

Current coverage focus:
- analytics metric generation
- narrative insights generation
- structured key insights schema and logic

---

## AWS Amplify Deployment

This repo is now structured for **Amplify frontend hosting** + a separately deployed FastAPI backend.

### 1) Deploy Backend (recommended: AWS App Runner)

Use `backend/Dockerfile` to deploy `FastAPI` as a container service.

Required backend environment variable:

- `ALLOWED_ORIGINS=https://<your-amplify-domain>,https://<your-custom-domain>`

Backend must be reachable over HTTPS, example:

- `https://api.yourdomain.com`

### 2) Deploy Frontend to Amplify

1. In Amplify Console, connect this repository.
2. Keep the repo root build spec (`amplify.yml`) enabled.
3. Add frontend environment variable in Amplify:
   - `VITE_API_BASE_URL=https://api.yourdomain.com/api`
4. Build and deploy.

### 3) Configure SPA Rewrites in Amplify

In Amplify Hosting Rewrites/Redirects, add:

- Source address: `/<*>`
- Target address: `/index.html`
- Type: `200 (Rewrite)`

This ensures React routes work on direct refresh.

### Deployment Files Added

- `amplify.yml` - Amplify monorepo build config for `frontend/`
- `frontend/.env.example` - frontend environment variables
- `backend/Dockerfile` - backend container deployment
- `backend/.env.example` - backend environment variables

---

## Suggested Enhancements

- add screenshot assets to `docs/images` for richer visual proof
- add Docker Compose for one-command startup
- add CI workflow for tests and linting
- add historical benchmark comparison (S&P 500 overlay)
