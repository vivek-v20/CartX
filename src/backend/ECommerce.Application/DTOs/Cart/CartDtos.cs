namespace ECommerce.Application.DTOs.Cart;

/// <summary>
/// Request payload to add/update a cart item.
/// </summary>
public class CartItemRequestDto
{
    public int ProductId { get; init; }
    public int Quantity { get; init; }
}

/// <summary>
/// Lightweight response DTO for a cart item.
/// </summary>
public class CartItemDto
{
    public int Id { get; init; }
    public int ProductId { get; init; }
    public string ProductName { get; init; } = string.Empty;
    public decimal UnitPrice { get; init; }
    public int Quantity { get; init; }
    public decimal SubTotal { get; init; }
    public string? ImageUrl { get; init; }
}

/// <summary>
/// Cart summary DTO returned from /api/cart endpoint.
/// </summary>
public class CartSummaryDto
{
    public IReadOnlyList<CartItemDto> Items { get; init; } = Array.Empty<CartItemDto>();
    public int TotalItems { get; init; }
    public decimal TotalAmount { get; init; }
}

