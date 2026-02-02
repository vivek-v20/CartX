using ECommerce.Application.DTOs.Cart;
using ECommerce.Application.Interfaces;
using ECommerce.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace ECommerce.Infrastructure.Services;

/// <summary>
/// Service for managing shopping cart items for a given user.
/// </summary>
public class CartService : ICartService
{
    private readonly ApplicationDbContext _dbContext;

    public CartService(ApplicationDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<CartSummaryDto> GetCartAsync(Guid userId, CancellationToken cancellationToken = default)
    {
        var items = await _dbContext.CartItems
            .AsNoTracking()
            .Include(ci => ci.Product)
            .Where(ci => ci.UserId == userId)
            .ToListAsync(cancellationToken);

        return MapToSummary(items);
    }

    public async Task<CartSummaryDto> AddItemAsync(
        Guid userId,
        CartItemRequestDto request,
        CancellationToken cancellationToken = default)
    {
        if (request.Quantity <= 0)
        {
            throw new ArgumentOutOfRangeException(nameof(request.Quantity), "Quantity must be greater than zero.");
        }

        var product = await _dbContext.Products
            .FirstOrDefaultAsync(p => p.Id == request.ProductId && p.IsActive, cancellationToken);

        if (product == null)
        {
            throw new InvalidOperationException("Product not found.");
        }

        var existingItem = await _dbContext.CartItems
            .FirstOrDefaultAsync(ci => ci.UserId == userId && ci.ProductId == request.ProductId, cancellationToken);

        if (existingItem == null)
        {
            existingItem = new Domain.Entities.CartItem
            {
                UserId = userId,
                ProductId = request.ProductId,
                Quantity = request.Quantity
            };

            _dbContext.CartItems.Add(existingItem);
        }
        else
        {
            existingItem.Quantity += request.Quantity;
        }

        await _dbContext.SaveChangesAsync(cancellationToken);

        return await GetCartAsync(userId, cancellationToken);
    }

    public async Task<CartSummaryDto> UpdateItemAsync(
        Guid userId,
        int cartItemId,
        int quantity,
        CancellationToken cancellationToken = default)
    {
        var item = await _dbContext.CartItems
            .FirstOrDefaultAsync(ci => ci.Id == cartItemId && ci.UserId == userId, cancellationToken);

        if (item == null)
        {
            throw new InvalidOperationException("Cart item not found.");
        }

        if (quantity <= 0)
        {
            _dbContext.CartItems.Remove(item);
        }
        else
        {
            item.Quantity = quantity;
        }

        await _dbContext.SaveChangesAsync(cancellationToken);

        return await GetCartAsync(userId, cancellationToken);
    }

    public async Task<CartSummaryDto> RemoveItemAsync(
        Guid userId,
        int cartItemId,
        CancellationToken cancellationToken = default)
    {
        var item = await _dbContext.CartItems
            .FirstOrDefaultAsync(ci => ci.Id == cartItemId && ci.UserId == userId, cancellationToken);

        if (item != null)
        {
            _dbContext.CartItems.Remove(item);
            await _dbContext.SaveChangesAsync(cancellationToken);
        }

        return await GetCartAsync(userId, cancellationToken);
    }

    private static CartSummaryDto MapToSummary(IReadOnlyCollection<Domain.Entities.CartItem> items)
    {
        var itemDtos = items.Select(ci => new CartItemDto
        {
            Id = ci.Id,
            ProductId = ci.ProductId,
            ProductName = ci.Product.Name,
            UnitPrice = ci.Product.Price,
            Quantity = ci.Quantity,
            SubTotal = ci.SubTotal,
            ImageUrl = ci.Product.Images
                .OrderByDescending(i => i.IsPrimary)
                .ThenBy(i => i.DisplayOrder)
                .Select(i => i.ImageUrl)
                .FirstOrDefault()
        }).ToList();

        return new CartSummaryDto
        {
            Items = itemDtos,
            TotalItems = itemDtos.Sum(i => i.Quantity),
            TotalAmount = itemDtos.Sum(i => i.SubTotal)
        };
    }
}

