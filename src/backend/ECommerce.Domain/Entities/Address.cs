namespace ECommerce.Domain.Entities;

/// <summary>
/// User address entity for shipping and billing
/// </summary>
public class Address : BaseEntity
{
    public int Id { get; set; }
    public Guid UserId { get; set; }
    public string Street { get; set; } = string.Empty;
    public string City { get; set; } = string.Empty;
    public string State { get; set; } = string.Empty;
    public string ZipCode { get; set; } = string.Empty;
    public string Country { get; set; } = string.Empty;
    public bool IsDefault { get; set; }
    public string? Label { get; set; } // e.g., "Home", "Work"

    // Navigation property
    public virtual ApplicationUser User { get; set; } = null!;
}










