from __future__ import annotations

from datetime import datetime

import pandas as pd
import yfinance as yf

PERIOD_MAP = {
    "1D": ("1d", "5m"),
    "5D": ("5d", "30m"),
    "1M": ("1mo", "1d"),
    "6M": ("6mo", "1d"),
    "1Y": ("1y", "1d"),
}


def _normalize_history(history: pd.DataFrame) -> pd.DataFrame:
    frame = history.reset_index().copy()
    datetime_col = "Datetime" if "Datetime" in frame.columns else "Date"
    frame["timestamp"] = pd.to_datetime(frame[datetime_col]).dt.strftime("%Y-%m-%dT%H:%M:%SZ")
    return frame


def get_stock_data(ticker: str, period: str) -> tuple[dict, pd.DataFrame]:
    ticker = ticker.upper().strip()
    if period not in PERIOD_MAP:
        raise ValueError("Unsupported period.")

    yf_ticker = yf.Ticker(ticker)
    info = yf_ticker.info or {}
    yf_period, interval = PERIOD_MAP[period]
    history = yf_ticker.history(period=yf_period, interval=interval, auto_adjust=False)

    if history.empty:
        raise ValueError("No historical data available for this ticker.")

    today = datetime.utcnow().date()
    history = history[history.index.date <= today]
    frame = _normalize_history(history)

    close_series = history["Close"].dropna()
    if close_series.empty:
        raise ValueError("No close price data available for this ticker.")

    current_price = float(close_series.iloc[-1])
    previous_close = float(close_series.iloc[-2]) if len(close_series) > 1 else current_price
    price_change = current_price - previous_close
    percent_change = (price_change / previous_close) * 100 if previous_close else 0.0

    summary = {
        "ticker": ticker,
        "company_name": info.get("shortName") or info.get("longName") or ticker,
        "current_price": round(current_price, 2),
        "price_change": round(price_change, 2),
        "percent_change": round(percent_change, 2),
        "market_cap": info.get("marketCap"),
        "volume": info.get("volume"),
        "pe_ratio": info.get("trailingPE"),
    }

    return summary, frame
