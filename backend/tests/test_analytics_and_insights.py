from __future__ import annotations

import numpy as np
import pandas as pd

from app.services.analytics import analyze_stock
from app.services.insights import generate_insights, generate_key_insights


def _build_frame(num_points: int = 70) -> pd.DataFrame:
    base = np.linspace(100, 140, num_points)
    oscillation = np.sin(np.arange(num_points) / 4) * 2
    close = base + oscillation
    return pd.DataFrame(
        {
            "timestamp": pd.date_range("2024-01-01", periods=num_points, freq="D").strftime("%Y-%m-%dT00:00:00Z"),
            "Open": close - 0.5,
            "High": close + 1.0,
            "Low": close - 1.0,
            "Close": close,
            "Volume": np.linspace(1_000_000, 1_500_000, num_points),
        }
    )


def test_analyze_stock_calculates_expected_keys() -> None:
    frame = _build_frame()
    historical, metrics = analyze_stock(frame)

    assert len(historical) == len(frame)
    assert {"daily_return_mean", "volatility", "moving_average_20", "moving_average_50", "trend"} <= set(metrics.keys())
    assert metrics["moving_average_20"] is not None
    assert metrics["moving_average_50"] is not None
    assert metrics["trend"] in {"uptrend", "downtrend", "sideways"}


def test_generate_insights_returns_readable_statements() -> None:
    frame = _build_frame()
    _, metrics = analyze_stock(frame)
    insights = generate_insights(frame, metrics)

    assert len(insights) >= 3
    assert any("30 sessions" in insight for insight in insights)
    assert all(isinstance(insight, str) and insight for insight in insights)


def test_generate_key_insights_returns_business_cards() -> None:
    frame = _build_frame()
    _, metrics = analyze_stock(frame)
    cards = generate_key_insights(frame, metrics)

    assert len(cards) >= 3
    for card in cards:
        assert {"title", "explanation", "business_impact", "signal", "confidence"} <= set(card.keys())
        assert card["signal"] in {"positive", "negative", "neutral"}
        assert card["confidence"] in {"high", "medium", "low"}
