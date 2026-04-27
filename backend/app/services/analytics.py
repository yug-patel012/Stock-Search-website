from __future__ import annotations

import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression


def _to_records(frame: pd.DataFrame) -> list[dict]:
    records: list[dict] = []
    for _, row in frame.iterrows():
        records.append(
            {
                "timestamp": row["timestamp"],
                "open": round(float(row["Open"]), 2),
                "high": round(float(row["High"]), 2),
                "low": round(float(row["Low"]), 2),
                "close": round(float(row["Close"]), 2),
                "volume": int(row["Volume"]) if not pd.isna(row["Volume"]) else 0,
            }
        )
    return records


def analyze_stock(frame: pd.DataFrame) -> tuple[list[dict], dict]:
    """
    Compute analyst-facing metrics from raw OHLCV series.

    Returns:
        historical records formatted for frontend charting
        metrics dictionary used by summary cards and insights engines
    """
    analysis_frame = frame.copy()
    analysis_frame["daily_return"] = analysis_frame["Close"].pct_change()
    analysis_frame["ma20"] = analysis_frame["Close"].rolling(window=20).mean()
    analysis_frame["ma50"] = analysis_frame["Close"].rolling(window=50).mean()

    returns = analysis_frame["daily_return"].dropna()
    volatility = float(returns.std()) if not returns.empty else 0.0
    avg_daily_return = float(returns.mean()) if not returns.empty else 0.0

    ma20 = analysis_frame["ma20"].dropna()
    ma50 = analysis_frame["ma50"].dropna()
    last_ma20 = float(ma20.iloc[-1]) if not ma20.empty else None
    last_ma50 = float(ma50.iloc[-1]) if not ma50.empty else None

    closes = analysis_frame["Close"].dropna()
    trend = "sideways"
    if len(closes) >= 20:
        start = float(closes.iloc[-20])
        end = float(closes.iloc[-1])
        delta = (end - start) / start if start else 0.0
        if delta > 0.03:
            trend = "uptrend"
        elif delta < -0.03:
            trend = "downtrend"

    prediction = None
    if len(closes) >= 20:
        x = np.arange(len(closes)).reshape(-1, 1)
        y = closes.values
        model = LinearRegression()
        model.fit(x, y)
        prediction = float(model.predict([[len(closes)]])[0])

    metrics = {
        "daily_return_mean": round(avg_daily_return * 100, 3),
        "volatility": round(volatility * 100, 3),
        "moving_average_20": round(last_ma20, 2) if last_ma20 is not None else None,
        "moving_average_50": round(last_ma50, 2) if last_ma50 is not None else None,
        "trend": trend,
        "prediction_next_close": round(prediction, 2) if prediction is not None else None,
    }

    return _to_records(analysis_frame), metrics
