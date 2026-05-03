from pydantic import BaseModel


class AssetRequest(BaseModel):
    ticker: str
    quantity: float
    buyPrice: float
    assetType: str