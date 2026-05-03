namespace WealthApp.Core.Models;

public class Asset
{
    public Guid Id { get; set; }

    public string Ticker { get; set; } = string.Empty;

    public decimal Quantity { get; set; }

    public decimal BuyPrice { get; set; }

    public string AssetType { get; set; } = string.Empty;

    public decimal? LastPrice { get; set; }

    public DateTime? LastUpdated { get; set; }

    public Guid UserId { get; set; }

    public User? User { get; set; }
}