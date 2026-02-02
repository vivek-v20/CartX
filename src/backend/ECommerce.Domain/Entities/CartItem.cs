namespace ECommerce.Domain.Entities;

/// <summary>
/// Shopping cart item entity
/// </summary>
public class CartItem : BaseEntity
{
    public int Id { get; set; }
    public Guid UserId { get; set; }
    public int ProductId { get; set; }
    public int Quantity { get; set; }

    // Navigation properties
    public virtual ApplicationUser User { get; set; } = null!;
    public virtual Product Product { get; set; } = null!;

    // Computed property
    public decimal SubTotal => Product?.Price * Quantity ?? 0;
}










