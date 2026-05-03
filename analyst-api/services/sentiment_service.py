import os
import requests

from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("FINNHUB_API_KEY")

BASE_URL = "https://finnhub.io/api/v1"


def get_market_news():

    url = (
        f"{BASE_URL}/news?category=general"
        f"&token={API_KEY}"
    )

    response = requests.get(url)

    data = response.json()

    return data[:10]



def get_company_news_sentiment(ticker: str):

    ticker = ticker.upper()

    url = (
        f"{BASE_URL}/news-sentiment"
        f"?symbol={ticker}"
        f"&token={API_KEY}"
    )

    response = requests.get(url)

    data = response.json()

    print(data)

    sentiment = data.get("sentiment") or {}
    buzz = data.get("buzz") or {}

    bullish = sentiment.get(
        "bullishPercent"
    )

    bearish = sentiment.get(
        "bearishPercent"
    )

    score = data.get(
        "companyNewsScore"
    )

    return {
        "ticker": ticker,

        "bullishPercentage":
            round((bullish or 0) * 100, 2),

        "bearishPercentage":
            round((bearish or 0) * 100, 2),

        "sentimentScore":
            round(score or 0, 2),

        "buzz": buzz.get(
            "articlesInLastWeek",
            0
        ),

        "recommendation":
            (
                "Bullish"
                if (score or 0) > 0.2
                else "Bearish"
                if (score or 0) < -0.2
                else "Neutral"
            )
    }