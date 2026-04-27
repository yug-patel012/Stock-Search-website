from io import BytesIO
import os

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse

from app.models.schemas import StockAnalysisResponse
from app.services.analytics import analyze_stock
from app.services.data_fetcher import get_stock_data
from app.services.insights import generate_insights, generate_key_insights
from app.services.report import build_pdf_report

app = FastAPI(title="Stock Analytics API", version="1.0.0")

raw_origins = os.getenv("ALLOWED_ORIGINS", "*")
allowed_origins = [origin.strip() for origin in raw_origins.split(",") if origin.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins or ["*"],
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


@app.get("/api/stock/{ticker}/report")
def get_stock_report(
    ticker: str,
    period: str = Query(default="1M", pattern="^(1D|5D|1M|6M|1Y)$"),
) -> StreamingResponse:
    try:
        summary, frame = get_stock_data(ticker=ticker, period=period)
        _, metrics = analyze_stock(frame)
        key_insights = generate_key_insights(frame, metrics)
        pdf_bytes = build_pdf_report(
            ticker=ticker.upper(),
            period=period,
            summary=summary,
            metrics=metrics,
            key_insights=key_insights,
        )
        headers = {"Content-Disposition": f'attachment; filename="{ticker.upper()}_{period}_report.pdf"'}
        return StreamingResponse(BytesIO(pdf_bytes), media_type="application/pdf", headers=headers)
    except ValueError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
    except Exception as exc:  # noqa: BLE001
        raise HTTPException(status_code=500, detail="Unable to generate PDF report.") from exc
