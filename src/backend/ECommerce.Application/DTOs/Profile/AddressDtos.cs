namespace ECommerce.Application.DTOs.Profile;

/// <summary>
/// Address DTO used for both reading and writing addresses.
/// </summary>
public class AddressDto
{
    public int Id { get; init; }
    public string Street { get; init; } = string.Empty;
    public string City { get; init; } = string.Empty;
    public string State { get; init; } = string.Empty;
    public string ZipCode { get; init; } = string.Empty;
    public string Country { get; init; } = string.Empty;
    public bool IsDefault { get; init; }
    public string? Label { get; init; }
}

