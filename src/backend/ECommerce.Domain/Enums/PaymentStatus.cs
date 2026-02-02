namespace ECommerce.Domain.Enums;

/// <summary>
/// Payment status from Stripe
/// </summary>
public enum PaymentStatus
{
    Pending = 0,
    Processing = 1,
    Succeeded = 2,
    Failed = 3,
    Cancelled = 4,
    Refunded = 5
}










