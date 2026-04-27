# Stock Market Analytics Web App

Production-ready full-stack stock analytics application with:

- FastAPI backend (Python, pandas, numpy, scikit-learn, yfinance)
- React frontend (hooks + functional components)
- Tailwind CSS styling
- Recharts visualization
- Watchlist persistence via localStorage

## Project Structure

- `backend/` - API, data fetchers, analytics engine, insights engine
- `frontend/` - React dashboard and UI components

## Features

- Search ticker symbols (AAPL, TSLA, etc.)
- Real-time quote summary (price, change, company)
- Interactive historical chart with filters (`1D`, `5D`, `1M`, `6M`, `1Y`)
- Python analytics:
  - Daily returns
  - Volatility
  - 20-day and 50-day moving averages
  - Trend detection
- Insight generation (human-readable market commentary)
- Simple linear regression next-close prediction
- Watchlist add/remove with localStorage persistence
- Dark mode toggle
- Compare watchlist stocks quickly
- Portfolio-ready Key Insights panel with business impact framing and confidence scoring
- Cleaner executive dashboard layout with improved visual hierarchy and readability
- Exportable PDF insight report per ticker and time window
- Methodology page with assumptions and KPI definitions
- Unit tests for analytics and insights logic

## Portfolio Value (Data Analyst Focus)

- **Business communication:** raw quant outputs are translated into concise decision-oriented narratives.
- **Analytical rigor:** volatility, return trends, moving averages, and participation (volume regime) are combined for stronger context.
- **Stakeholder usability:** confidence tags and signal polarity allow quick scanning for non-technical users.
- **Technical quality:** modular architecture across API, analytics engine, and UI component layers.

## Backend Architecture

- `app/services/data_fetcher.py` - market data ingestion and normalization
- `app/services/analytics.py` - metric computation (returns, volatility, trend, MAs, prediction)
- `app/services/insights.py` - narrative insights + business-focused key insights cards
- `app/models/schemas.py` - typed API contracts
- `app/main.py` - route composition and orchestration

### Response Contract Highlights

`GET /api/stock/{ticker}` now returns:

- `insights`: plain-language analyst notes
- `key_insights`: structured cards with:
  - `title`
  - `explanation`
  - `business_impact`
  - `signal` (`positive|negative|neutral`)
  - `confidence` (`high|medium|low`)

## Frontend Architecture

- `src/components/KeyInsightsPanel.jsx` - executive-style key insight cards
- `src/components/InsightsPanel.jsx` - detailed analyst notes
- `src/components/PriceChart.jsx` - trend chart with graceful empty state
- `src/components/MetricsPanel.jsx` - KPI overview cards
- `src/components/StockSummaryCard.jsx` - quote and company summary
- `src/components/Watchlist.jsx` / `ComparePanel.jsx` - portfolio monitoring tools
- `src/services/api.js` - isolated API client layer
- `src/hooks/useLocalStorage.js` - persistent UI state abstraction

## Backend Setup

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Backend runs at `http://127.0.0.1:8000`.

## Run Unit Tests

```bash
cd backend
source .venv/bin/activate
pytest -q
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://127.0.0.1:5173` and proxies `/api` calls to backend.

## API Endpoint

- `GET /api/stock/{ticker}?period=1M`
- `GET /api/stock/{ticker}/report?period=1M` (PDF export)

Allowed periods: `1D`, `5D`, `1M`, `6M`, `1Y`

Response includes:
- `summary`: quote and company data
- `historical`: OHLCV time-series points
- `metrics`: volatility, moving averages, trend, prediction
- `insights`: natural language analytics insights
