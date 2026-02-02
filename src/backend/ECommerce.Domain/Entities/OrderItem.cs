namespace ECommerce.Domain.Entities;

/// <summary>
/// Order line item entity
/// </summary>
public class OrderItem : BaseEntity
{
    public int Id { get; set; }
    public int OrderId { get; set; }
    public int ProductId { get; set; }
    public int Quantity { get; set; }
    public decimal UnitPrice { get; set; } // Price at time of purchase
    public decimal SubTotal { get; set; }

    // Navigation properties
    public virtual Order Order { get; set; } = null!;
    public virtual Product Product { get; set; } = null!;
}










