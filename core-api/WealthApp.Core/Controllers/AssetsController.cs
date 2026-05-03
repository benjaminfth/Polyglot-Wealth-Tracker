using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WealthApp.Core.Data;
using WealthApp.Core.DTOs;
using WealthApp.Core.Models;

namespace WealthApp.Core.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class AssetsController : ControllerBase
{
    private readonly AppDbContext _context;

    public AssetsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost]
    public async Task<IActionResult> CreateAsset(CreateAssetDto dto)
    {
        var userIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (userIdClaim == null)
        {
            return Unauthorized();
        }

        var asset = new Asset
        {
            Ticker = dto.Ticker.ToUpper(),
            Quantity = dto.Quantity,
            BuyPrice = dto.BuyPrice,
            AssetType = dto.AssetType,
            UserId = Guid.Parse(userIdClaim)
        };

        _context.Assets.Add(asset);

        await _context.SaveChangesAsync();

        return Ok(asset);
    }

    [HttpGet]
    public async Task<IActionResult> GetAssets()
    {
        var userIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (userIdClaim == null)
        {
            return Unauthorized();
        }

        var userId = Guid.Parse(userIdClaim);

        var assets = await _context.Assets
            .Where(a => a.UserId == userId)
            .ToListAsync();

        return Ok(assets);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteAsset(Guid id)
    {
        var userIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (userIdClaim == null)
        {
            return Unauthorized();
        }

        var userId = Guid.Parse(userIdClaim);

        var asset = await _context.Assets
            .FirstOrDefaultAsync(a =>
                a.Id == id &&
                a.UserId == userId
            );

        if (asset == null)
        {
            return NotFound();
        }

        _context.Assets.Remove(asset);

        await _context.SaveChangesAsync();

        return Ok("Asset deleted");
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateAsset(
        Guid id,
        CreateAssetDto dto
    )
    {
        var userIdClaim = User.FindFirstValue(
            ClaimTypes.NameIdentifier
        );

        if (userIdClaim == null)
        {
            return Unauthorized();
        }

        var userId = Guid.Parse(userIdClaim);

        var asset = await _context.Assets
            .FirstOrDefaultAsync(a =>
                a.Id == id &&
                a.UserId == userId
            );

        if (asset == null)
        {
            return NotFound();
        }

        asset.Ticker = dto.Ticker.ToUpper();
        asset.Quantity = dto.Quantity;
        asset.BuyPrice = dto.BuyPrice;
        asset.AssetType = dto.AssetType;

        await _context.SaveChangesAsync();

        return Ok(asset);
    }
}