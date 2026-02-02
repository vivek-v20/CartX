using System.Security.Claims;
using ECommerce.Application.DTOs.Profile;
using ECommerce.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ECommerce.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ProfileController : ControllerBase
{
    private readonly IProfileService _profileService;

    public ProfileController(IProfileService profileService)
    {
        _profileService = profileService;
    }

    private Guid GetUserId()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        return Guid.Parse(userId ?? throw new InvalidOperationException("User id not found in token."));
    }

    /// <summary>
    /// Get all addresses for current user.
    /// </summary>
    [HttpGet("addresses")]
    [ProducesResponseType(typeof(IEnumerable<AddressDto>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetAddresses(CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        var addresses = await _profileService.GetAddressesAsync(userId, cancellationToken);
        return Ok(addresses);
    }

    /// <summary>
    /// Create or update an address.
    /// When Id is 0, a new address is created.
    /// </summary>
    [HttpPost("addresses")]
    [ProducesResponseType(typeof(AddressDto), StatusCodes.Status200OK)]
    public async Task<IActionResult> SaveAddress([FromBody] AddressDto address, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        var result = await _profileService.AddOrUpdateAddressAsync(userId, address, cancellationToken);
        return Ok(result);
    }

    /// <summary>
    /// Delete an address.
    /// </summary>
    [HttpDelete("addresses/{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    public async Task<IActionResult> DeleteAddress(int id, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        await _profileService.DeleteAddressAsync(userId, id, cancellationToken);
        return NoContent();
    }
}

