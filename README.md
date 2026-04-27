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

## Backend Setup

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Backend runs at `http://127.0.0.1:8000`.

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://127.0.0.1:5173` and proxies `/api` calls to backend.

## API Endpoint

- `GET /api/stock/{ticker}?period=1M`

Allowed periods: `1D`, `5D`, `1M`, `6M`, `1Y`

Response includes:
- `summary`: quote and company data
- `historical`: OHLCV time-series points
- `metrics`: volatility, moving averages, trend, prediction
- `insights`: natural language analytics insights
