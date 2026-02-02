using ECommerce.Application.DTOs.Profile;

namespace ECommerce.Application.Interfaces;

public interface IProfileService
{
    Task<IReadOnlyList<AddressDto>> GetAddressesAsync(Guid userId, CancellationToken cancellationToken = default);
    Task<AddressDto> AddOrUpdateAddressAsync(Guid userId, AddressDto address, CancellationToken cancellationToken = default);
    Task<bool> DeleteAddressAsync(Guid userId, int addressId, CancellationToken cancellationToken = default);
}

