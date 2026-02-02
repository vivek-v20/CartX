using System.Security.Claims;
using ECommerce.Application.DTOs.Cart;
using ECommerce.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ECommerce.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class CartController : ControllerBase
{
    private readonly ICartService _cartService;

    public CartController(ICartService cartService)
    {
        _cartService = cartService;
    }

    private Guid GetUserId()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        return Guid.Parse(userId ?? throw new InvalidOperationException("User id not found in token."));
    }

    /// <summary>
    /// Get current user's cart.
    /// </summary>
    [HttpGet]
    [ProducesResponseType(typeof(CartSummaryDto), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetCart(CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        var cart = await _cartService.GetCartAsync(userId, cancellationToken);
        return Ok(cart);
    }

    /// <summary>
    /// Add item to cart or increase quantity if it already exists.
    /// </summary>
    [HttpPost("items")]
    [ProducesResponseType(typeof(CartSummaryDto), StatusCodes.Status200OK)]
    public async Task<IActionResult> AddItem([FromBody] CartItemRequestDto request, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        var cart = await _cartService.AddItemAsync(userId, request, cancellationToken);
        return Ok(cart);
    }

    /// <summary>
    /// Update quantity of a cart item. Quantity &lt;= 0 removes the item.
    /// </summary>
    [HttpPut("items/{id:int}")]
    [ProducesResponseType(typeof(CartSummaryDto), StatusCodes.Status200OK)]
    public async Task<IActionResult> UpdateItem(int id, [FromBody] CartItemRequestDto request, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        var cart = await _cartService.UpdateItemAsync(userId, id, request.Quantity, cancellationToken);
        return Ok(cart);
    }

    /// <summary>
    /// Remove a cart item.
    /// </summary>
    [HttpDelete("items/{id:int}")]
    [ProducesResponseType(typeof(CartSummaryDto), StatusCodes.Status200OK)]
    public async Task<IActionResult> RemoveItem(int id, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        var cart = await _cartService.RemoveItemAsync(userId, id, cancellationToken);
        return Ok(cart);
    }
}

