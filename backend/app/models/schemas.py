from typing import List, Literal, Optional

from pydantic import BaseModel


class StockSummary(BaseModel):
    ticker: str
    company_name: str
    current_price: float
    price_change: float
    percent_change: float
    market_cap: Optional[float]
    volume: Optional[int]
    pe_ratio: Optional[float]


class HistoricalPoint(BaseModel):
    timestamp: str
    open: float
    high: float
    low: float
    close: float
    volume: int


class AnalysisMetrics(BaseModel):
    daily_return_mean: float
    volatility: float
    moving_average_20: Optional[float]
    moving_average_50: Optional[float]
    trend: Literal["uptrend", "downtrend", "sideways"]
    prediction_next_close: Optional[float]


class KeyInsight(BaseModel):
    title: str
    explanation: str
    business_impact: str
    signal: Literal["positive", "negative", "neutral"]
    confidence: Literal["high", "medium", "low"]


class StockAnalysisResponse(BaseModel):
    summary: StockSummary
    period: str
    historical: List[HistoricalPoint]
    metrics: AnalysisMetrics
    insights: List[str]
    key_insights: List[KeyInsight]
