using Microsoft.EntityFrameworkCore;
using WealthApp.Core.Models;

namespace WealthApp.Core.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    public DbSet<User> Users => Set<User>();

    public DbSet<Asset> Assets => Set<Asset>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.Entity<User>()
            .HasIndex(u => u.Username)
            .IsUnique();

        builder.Entity<Asset>()
            .Property(a => a.Ticker)
            .HasMaxLength(10);

        builder.Entity<Asset>()
            .Property(a => a.BuyPrice)
            .HasPrecision(18, 4);

        builder.Entity<Asset>()
            .Property(a => a.Quantity)
            .HasPrecision(18, 8);

        builder.Entity<Asset>()
            .Property(a => a.LastPrice)
            .HasPrecision(18, 4);
    }
}