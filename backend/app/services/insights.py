from __future__ import annotations

import pandas as pd


def generate_insights(frame: pd.DataFrame, metrics: dict) -> list[str]:
    insights: list[str] = []
    close_prices = frame["Close"].dropna()
    if close_prices.empty:
        return ["Not enough data to generate insights."]

    latest_close = float(close_prices.iloc[-1])

    if len(close_prices) >= 30:
        close_30_days_ago = float(close_prices.iloc[-30])
        change_pct = ((latest_close - close_30_days_ago) / close_30_days_ago) * 100 if close_30_days_ago else 0
        direction = "increased" if change_pct >= 0 else "decreased"
        insights.append(f"Stock has {direction} {abs(change_pct):.2f}% over the past 30 sessions.")

    volatility = metrics.get("volatility", 0)
    if volatility > 3:
        insights.append("Volatility is high compared to typical large-cap daily movement.")
    elif volatility < 1:
        insights.append("Volatility is relatively low, indicating steadier price movement recently.")
    else:
        insights.append("Volatility is moderate and within a normal trading range.")

    ma50 = metrics.get("moving_average_50")
    if ma50 is not None:
        if latest_close > ma50:
            insights.append("Price is above the 50-day moving average, which can indicate bullish momentum.")
        elif latest_close < ma50:
            insights.append("Price is below the 50-day moving average, which can indicate bearish momentum.")

    trend = metrics.get("trend", "sideways")
    if trend == "uptrend":
        insights.append("Recent trend is upward based on short-term price progression.")
    elif trend == "downtrend":
        insights.append("Recent trend is downward based on short-term price progression.")
    else:
        insights.append("Recent trend is sideways with limited directional conviction.")

    return insights
