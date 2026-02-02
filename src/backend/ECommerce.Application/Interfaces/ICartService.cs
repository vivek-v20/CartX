using ECommerce.Application.DTOs.Cart;

namespace ECommerce.Application.Interfaces;

public interface ICartService
{
    Task<CartSummaryDto> GetCartAsync(Guid userId, CancellationToken cancellationToken = default);
    Task<CartSummaryDto> AddItemAsync(Guid userId, CartItemRequestDto request, CancellationToken cancellationToken = default);
    Task<CartSummaryDto> UpdateItemAsync(Guid userId, int cartItemId, int quantity, CancellationToken cancellationToken = default);
    Task<CartSummaryDto> RemoveItemAsync(Guid userId, int cartItemId, CancellationToken cancellationToken = default);
}

