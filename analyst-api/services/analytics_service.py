from services.market_service import get_stock_price


def calculate_asset_metrics(asset):
    
    print(asset["ticker"])
    current_price = get_stock_price(asset["ticker"])

    if current_price is None:
        return None

    quantity = float(asset["quantity"])
    buy_price = float(asset["buyPrice"])

    total_cost = quantity * buy_price

    current_value = quantity * current_price

    profit_loss = current_value - total_cost

    roi_percentage = (profit_loss / total_cost) * 100

    return {
        "ticker": asset["ticker"],
        "assetType": asset["assetType"],
        "quantity": quantity,
        "buyPrice": buy_price,
        "currentPrice": current_price,
        "totalCost": round(total_cost, 2),
        "currentValue": round(current_value, 2),
        "profitLoss": round(profit_loss, 2),
        "roiPercentage": round(roi_percentage, 2)
    }

def calculate_portfolio_metrics(assets):

    analyzed_assets = []

    portfolio_total = 0
    total_invested = 0

    for asset in assets:

        metrics = calculate_asset_metrics(asset)

        if metrics is None:
            continue

        analyzed_assets.append(metrics)

        portfolio_total += metrics["currentValue"]

        total_invested += metrics["totalCost"]

    total_profit_loss = portfolio_total - total_invested

    overall_roi = 0

    if total_invested > 0:
        overall_roi = (
            total_profit_loss / total_invested
        ) * 100

    return {
        "portfolioValue": round(portfolio_total, 2),
        "totalInvested": round(total_invested, 2),
        "totalProfitLoss": round(total_profit_loss, 2),
        "overallROI": round(overall_roi, 2),
        "assets": analyzed_assets
    }