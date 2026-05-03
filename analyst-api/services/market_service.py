import yfinance as yf


def get_stock_price(ticker: str):
    stock = yf.Ticker(ticker)

    history = stock.history(period="1d")

    if history.empty:
        return None

    latest_price = history["Close"].iloc[-1]

    return round(float(latest_price), 2)