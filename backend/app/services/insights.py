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


def generate_key_insights(frame: pd.DataFrame, metrics: dict) -> list[dict]:
    """
    Build business-oriented insight cards for portfolio presentation.

    Each insight intentionally includes:
    - what happened (title)
    - analytical reasoning (explanation)
    - business implication (business_impact)
    - signal polarity and confidence for quick scanning
    """
    close_prices = frame["Close"].dropna()
    volume_series = frame["Volume"].dropna()

    if close_prices.empty:
        return [
            {
                "title": "Insufficient data",
                "explanation": "The selected stock does not have enough valid historical points for robust analysis.",
                "business_impact": "Use a longer lookback period or another ticker before making decisions.",
                "signal": "neutral",
                "confidence": "low",
            }
        ]

    latest_close = float(close_prices.iloc[-1])
    cards: list[dict] = []

    if len(close_prices) >= 30:
        base_price = float(close_prices.iloc[-30])
        pct_30 = ((latest_close - base_price) / base_price) * 100 if base_price else 0.0
        signal = "positive" if pct_30 >= 0 else "negative"
        cards.append(
            {
                "title": f"30-session performance: {pct_30:+.2f}%",
                "explanation": "Price momentum over the past month indicates the direction and speed of market sentiment.",
                "business_impact": (
                    "Positive momentum can support growth-oriented positioning; negative momentum may justify risk controls."
                ),
                "signal": signal,
                "confidence": "high",
            }
        )

    volatility = float(metrics.get("volatility", 0))
    if volatility > 3:
        cards.append(
            {
                "title": "Elevated risk profile",
                "explanation": f"Daily volatility is {volatility:.2f}%, which is high for most large-cap equities.",
                "business_impact": "Higher uncertainty can increase drawdown risk and may require tighter stop-loss rules.",
                "signal": "negative",
                "confidence": "high",
            }
        )
    elif volatility < 1:
        cards.append(
            {
                "title": "Stable price behavior",
                "explanation": f"Daily volatility is {volatility:.2f}%, suggesting comparatively steady movement.",
                "business_impact": "Lower volatility can be attractive for conservative allocation strategies.",
                "signal": "positive",
                "confidence": "medium",
            }
        )
    else:
        cards.append(
            {
                "title": "Balanced volatility regime",
                "explanation": f"Daily volatility is {volatility:.2f}%, within a normal trading range.",
                "business_impact": "Current risk profile supports neutral sizing until a breakout or breakdown appears.",
                "signal": "neutral",
                "confidence": "medium",
            }
        )

    ma50 = metrics.get("moving_average_50")
    if ma50 is not None:
        if latest_close > ma50:
            cards.append(
                {
                    "title": "Bullish technical confirmation",
                    "explanation": "Current price is trading above the 50-day moving average.",
                    "business_impact": "This can strengthen the case for momentum continuation in tactical portfolios.",
                    "signal": "positive",
                    "confidence": "medium",
                }
            )
        else:
            cards.append(
                {
                    "title": "Bearish technical pressure",
                    "explanation": "Current price is trading below the 50-day moving average.",
                    "business_impact": "Momentum weakness may warrant cautious entries or defensive rebalancing.",
                    "signal": "negative",
                    "confidence": "medium",
                }
            )

    if len(volume_series) >= 20:
        recent_avg = float(volume_series.tail(5).mean())
        baseline_avg = float(volume_series.tail(20).mean())
        ratio = recent_avg / baseline_avg if baseline_avg else 1.0
        if ratio > 1.2:
            cards.append(
                {
                    "title": "Participation is increasing",
                    "explanation": f"Recent volume is {ratio:.2f}x the 20-session average, indicating stronger participation.",
                    "business_impact": "High participation can validate recent price moves and improve signal reliability.",
                    "signal": "positive",
                    "confidence": "medium",
                }
            )
        elif ratio < 0.8:
            cards.append(
                {
                    "title": "Participation is fading",
                    "explanation": f"Recent volume is only {ratio:.2f}x the 20-session average.",
                    "business_impact": "Lower participation can weaken conviction behind the current price trend.",
                    "signal": "negative",
                    "confidence": "low",
                }
            )

    return cards[:4]
