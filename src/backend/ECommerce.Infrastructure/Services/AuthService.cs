using ECommerce.Application.DTOs.Auth;
using ECommerce.Application.Interfaces;
using ECommerce.Domain.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Configuration;
using System.Security.Claims;

namespace ECommerce.Infrastructure.Services;

public class AuthService : IAuthService
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly ITokenService _tokenService;
    private readonly IConfiguration _configuration;

    public AuthService(
        UserManager<ApplicationUser> userManager,
        ITokenService tokenService,
        IConfiguration configuration)
    {
        _userManager = userManager;
        _tokenService = tokenService;
        _configuration = configuration;
    }

    public async Task<AuthResponseDto> RegisterAsync(RegisterDto registerDto)
    {
        var existingUser = await _userManager.FindByEmailAsync(registerDto.Email);
        if (existingUser != null)
        {
            return new AuthResponseDto
            {
                Succeeded = false,
                Errors = ["A user with this email already exists."]
            };
        }

        var user = new ApplicationUser
        {
            UserName = registerDto.Email,
            Email = registerDto.Email,
            FirstName = registerDto.FirstName,
            LastName = registerDto.LastName,
            EmailConfirmed = true // For development; in production, implement email verification
        };

        var result = await _userManager.CreateAsync(user, registerDto.Password);

        if (!result.Succeeded)
        {
            return new AuthResponseDto
            {
                Succeeded = false,
                Errors = result.Errors.Select(e => e.Description)
            };
        }

        // Assign default "Customer" role
        await _userManager.AddToRoleAsync(user, "Customer");

        // Generate tokens
        var token = await _tokenService.GenerateAccessTokenAsync(user);
        var refreshToken = _tokenService.GenerateRefreshToken();

        // Store refresh token
        await _userManager.SetAuthenticationTokenAsync(user, "ECommerce", "RefreshToken", refreshToken);

        var roles = await _userManager.GetRolesAsync(user);

        return new AuthResponseDto
        {
            Succeeded = true,
            Token = token,
            RefreshToken = refreshToken,
            Expiration = DateTime.UtcNow.AddMinutes(int.Parse(_configuration["JwtSettings:ExpirationMinutes"] ?? "60")),
            User = new UserDto
            {
                Id = user.Id,
                Email = user.Email!,
                FirstName = user.FirstName,
                LastName = user.LastName,
                Roles = roles
            }
        };
    }

    public async Task<AuthResponseDto> LoginAsync(LoginDto loginDto)
    {
        var user = await _userManager.FindByEmailAsync(loginDto.Email);

        if (user == null || !await _userManager.CheckPasswordAsync(user, loginDto.Password))
        {
            return new AuthResponseDto
            {
                Succeeded = false,
                Errors = ["Invalid email or password."]
            };
        }

        if (!user.IsActive)
        {
            return new AuthResponseDto
            {
                Succeeded = false,
                Errors = ["This account has been deactivated."]
            };
        }

        // Generate tokens
        var token = await _tokenService.GenerateAccessTokenAsync(user);
        var refreshToken = _tokenService.GenerateRefreshToken();

        // Store refresh token
        await _userManager.SetAuthenticationTokenAsync(user, "ECommerce", "RefreshToken", refreshToken);

        var roles = await _userManager.GetRolesAsync(user);

        return new AuthResponseDto
        {
            Succeeded = true,
            Token = token,
            RefreshToken = refreshToken,
            Expiration = DateTime.UtcNow.AddMinutes(int.Parse(_configuration["JwtSettings:ExpirationMinutes"] ?? "60")),
            User = new UserDto
            {
                Id = user.Id,
                Email = user.Email!,
                FirstName = user.FirstName,
                LastName = user.LastName,
                Roles = roles
            }
        };
    }

    /// <summary>
    /// Refreshes an expired access token using a valid refresh token.
    /// Flow: 1) Extract user from expired token, 2) Validate refresh token against DB,
    /// 3) Generate new tokens, 4) Store new refresh token (invalidates old one)
    /// </summary>
    public async Task<AuthResponseDto> RefreshTokenAsync(RefreshTokenDto refreshTokenDto)
    {
        // Step 1: Extract user information from the EXPIRED access token
        // Even though token is expired, we can still read its claims (user ID, email, etc.)
        var principal = _tokenService.GetPrincipalFromExpiredToken(refreshTokenDto.Token);

        if (principal == null)
        {
            return new AuthResponseDto
            {
                Succeeded = false,
                Errors = ["Invalid token."]
            };
        }

        // Step 2: Get user ID from the token's claims
        var userId = principal.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userId))
        {
            return new AuthResponseDto
            {
                Succeeded = false,
                Errors = ["Invalid token."]
            };
        }

        // Step 3: Find the user in database
        var user = await _userManager.FindByIdAsync(userId);
        if (user == null)
        {
            return new AuthResponseDto
            {
                Succeeded = false,
                Errors = ["User not found."]
            };
        }

        // Step 4: Get the stored refresh token from database (UserTokens table)
        // This is the refresh token we stored when user logged in
        var storedRefreshToken = await _userManager.GetAuthenticationTokenAsync(
            user, 
            "ECommerce",      // Login provider name (we use "ECommerce" as identifier)
            "RefreshToken"    // Token name (we store refresh tokens with this name)
        );
        
        // Step 5: Validate that the provided refresh token matches what's in database
        // This prevents token reuse attacks - if someone steals a refresh token,
        // they can only use it once before it gets rotated
        if (storedRefreshToken != refreshTokenDto.RefreshToken)
        {
            return new AuthResponseDto
            {
                Succeeded = false,
                Errors = ["Invalid refresh token."]
            };
        }

        // Step 6: Generate NEW access token (with fresh expiration)
        var newToken = await _tokenService.GenerateAccessTokenAsync(user);
        
        // Step 7: Generate NEW refresh token (token rotation for security)
        var newRefreshToken = _tokenService.GenerateRefreshToken();

        // Step 8: Store the NEW refresh token in database, replacing the old one
        // This makes the old refresh token invalid - can't be reused
        await _userManager.SetAuthenticationTokenAsync(
            user, 
            "ECommerce", 
            "RefreshToken", 
            newRefreshToken
        );

        var roles = await _userManager.GetRolesAsync(user);

        return new AuthResponseDto
        {
            Succeeded = true,
            Token = newToken,              // New access token (60 min expiration)
            RefreshToken = newRefreshToken, // New refresh token (replaces old one)
            Expiration = DateTime.UtcNow.AddMinutes(int.Parse(_configuration["JwtSettings:ExpirationMinutes"] ?? "60")),
            User = new UserDto
            {
                Id = user.Id,
                Email = user.Email!,
                FirstName = user.FirstName,
                LastName = user.LastName,
                Roles = roles
            }
        };
    }

    /// <summary>
    /// Revokes (deletes) the refresh token from database.
    /// This is called during logout - after this, user must login again to get new tokens.
    /// The refresh token is removed from UserTokens table.
    /// </summary>
    public async Task<bool> RevokeTokenAsync(string userId)
    {
        var user = await _userManager.FindByIdAsync(userId);
        if (user == null)
        {
            return false;
        }

        // Delete the refresh token from UserTokens table
        // After this, even if client still has the refresh token, it won't work
        // because it's no longer in the database
        await _userManager.RemoveAuthenticationTokenAsync(
            user, 
            "ECommerce",      // Login provider
            "RefreshToken"    // Token name
        );
        
        return true;
    }
}










