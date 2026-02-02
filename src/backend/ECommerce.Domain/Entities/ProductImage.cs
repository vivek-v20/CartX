namespace ECommerce.Domain.Entities;

/// <summary>
/// Product image entity for gallery support
/// </summary>
public class ProductImage : BaseEntity
{
    public int Id { get; set; }
    public int ProductId { get; set; }
    public string ImageUrl { get; set; } = string.Empty;
    public string? AltText { get; set; }
    public int DisplayOrder { get; set; }
    public bool IsPrimary { get; set; }

    // Navigation property
    public virtual Product Product { get; set; } = null!;
}










