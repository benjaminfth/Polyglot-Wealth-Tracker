from fastapi import FastAPI, HTTPException, Depends
from typing import List
from fastapi.middleware.cors import CORSMiddleware
from security.jwt_handler import verify_token
from models.portfolio_models import AssetRequest
from services.market_service import get_stock_price
from services.analytics_service import (
    calculate_portfolio_metrics
)
from services.sentiment_service import (
    get_market_news,
    get_company_news_sentiment
)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {
        "message": "Polyglot Wealth Analyst API Running"
    }


@app.get("/price/{ticker}")
def fetch_price(ticker: str):

    price = get_stock_price(ticker)

    if price is None:
        raise HTTPException(
            status_code=404,
            detail="Ticker not found"
        )

    return {
        "ticker": ticker.upper(),
        "price": price
    }

@app.get("/market-news")
def market_news(
    user = Depends(verify_token)
):

    return get_market_news()

@app.get("/sentiment/{ticker}")
def market_sentiment(
    ticker: str,
    user = Depends(verify_token)
):

    return get_company_news_sentiment(ticker)


@app.post("/analyze")
def analyze_portfolio(
    assets: List[AssetRequest],
    user = Depends(verify_token)
):
    result = calculate_portfolio_metrics(
        [asset.dict() for asset in assets]
    )

    return result