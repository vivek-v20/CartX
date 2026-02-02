using ECommerce.Domain.Enums;

namespace ECommerce.Domain.Entities;

/// <summary>
/// Payment entity for Stripe integration
/// </summary>
public class Payment : BaseEntity
{
    public int Id { get; set; }
    public int OrderId { get; set; }
    public string StripePaymentIntentId { get; set; } = string.Empty;
    public string? StripeCustomerId { get; set; }
    public PaymentStatus Status { get; set; } = PaymentStatus.Pending;
    public decimal Amount { get; set; }
    public string Currency { get; set; } = "usd";
    public string? FailureMessage { get; set; }

    // Navigation property
    public virtual Order Order { get; set; } = null!;
}










