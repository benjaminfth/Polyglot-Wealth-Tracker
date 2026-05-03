namespace WealthApp.Core.DTOs;

public class CreateAssetDto
{
    public string Ticker { get; set; } = string.Empty;

    public decimal Quantity { get; set; }

    public decimal BuyPrice { get; set; }

    public string AssetType { get; set; } = string.Empty;
}