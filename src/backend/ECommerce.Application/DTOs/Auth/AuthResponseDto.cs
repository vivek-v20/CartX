namespace ECommerce.Application.DTOs.Auth;

public record AuthResponseDto
{
    public bool Succeeded { get; init; }
    public string? Token { get; init; }
    public string? RefreshToken { get; init; }
    public DateTime? Expiration { get; init; }
    public UserDto? User { get; init; }
    public IEnumerable<string>? Errors { get; init; }
}

public record UserDto
{
    public Guid Id { get; init; }
    public string Email { get; init; } = string.Empty;
    public string FirstName { get; init; } = string.Empty;
    public string LastName { get; init; } = string.Empty;
    public IEnumerable<string> Roles { get; init; } = [];
}










