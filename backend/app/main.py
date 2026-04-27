from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

from app.models.schemas import StockAnalysisResponse
from app.services.analytics import analyze_stock
from app.services.data_fetcher import get_stock_data
from app.services.insights import generate_insights, generate_key_insights

app = FastAPI(title="Stock Analytics API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check() -> dict:
    return {"status": "ok"}


@app.get("/api/stock/{ticker}", response_model=StockAnalysisResponse)
def get_stock_analytics(
    ticker: str,
    period: str = Query(default="1M", pattern="^(1D|5D|1M|6M|1Y)$"),
) -> StockAnalysisResponse:
    try:
        summary, frame = get_stock_data(ticker=ticker, period=period)
        historical, metrics = analyze_stock(frame)
        insights = generate_insights(frame, metrics)
        key_insights = generate_key_insights(frame, metrics)
        return StockAnalysisResponse(
            summary=summary,
            period=period,
            historical=historical,
            metrics=metrics,
            insights=insights,
            key_insights=key_insights,
        )
    except ValueError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
    except Exception as exc:  # noqa: BLE001
        raise HTTPException(status_code=500, detail="Unable to fetch stock analytics.") from exc
