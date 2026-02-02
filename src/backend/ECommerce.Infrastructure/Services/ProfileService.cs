using ECommerce.Application.DTOs.Profile;
using ECommerce.Application.Interfaces;
using ECommerce.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace ECommerce.Infrastructure.Services;

/// <summary>
/// Service for managing user profile data such as addresses.
/// </summary>
public class ProfileService : IProfileService
{
    private readonly ApplicationDbContext _dbContext;

    public ProfileService(ApplicationDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<AddressDto>> GetAddressesAsync(
        Guid userId,
        CancellationToken cancellationToken = default)
    {
        var addresses = await _dbContext.Addresses
            .AsNoTracking()
            .Where(a => a.UserId == userId)
            .OrderByDescending(a => a.IsDefault)
            .ThenBy(a => a.Id)
            .ToListAsync(cancellationToken);

        return addresses
            .Select(MapToDto)
            .ToList();
    }

    public async Task<AddressDto> AddOrUpdateAddressAsync(
        Guid userId,
        AddressDto address,
        CancellationToken cancellationToken = default)
    {
        Domain.Entities.Address entity;

        if (address.Id == 0)
        {
            entity = new Domain.Entities.Address
            {
                UserId = userId
            };

            _dbContext.Addresses.Add(entity);
        }
        else
        {
            entity = await _dbContext.Addresses
                .FirstOrDefaultAsync(a => a.Id == address.Id && a.UserId == userId, cancellationToken)
                ?? throw new InvalidOperationException("Address not found.");
        }

        entity.Street = address.Street;
        entity.City = address.City;
        entity.State = address.State;
        entity.ZipCode = address.ZipCode;
        entity.Country = address.Country;
        entity.Label = address.Label;

        // Handle default address flag:
        // If this address is marked as default, unset default on all other addresses for this user.
        if (address.IsDefault)
        {
            var otherAddresses = _dbContext.Addresses.Where(a => a.UserId == userId && a.Id != entity.Id);
            await otherAddresses.ForEachAsync(a => a.IsDefault = false, cancellationToken);
            entity.IsDefault = true;
        }

        await _dbContext.SaveChangesAsync(cancellationToken);

        return MapToDto(entity);
    }

    public async Task<bool> DeleteAddressAsync(
        Guid userId,
        int addressId,
        CancellationToken cancellationToken = default)
    {
        var entity = await _dbContext.Addresses
            .FirstOrDefaultAsync(a => a.Id == addressId && a.UserId == userId, cancellationToken);

        if (entity == null)
        {
            return false;
        }

        _dbContext.Addresses.Remove(entity);
        await _dbContext.SaveChangesAsync(cancellationToken);
        return true;
    }

    private static AddressDto MapToDto(Domain.Entities.Address entity) => new()
    {
        Id = entity.Id,
        Street = entity.Street,
        City = entity.City,
        State = entity.State,
        ZipCode = entity.ZipCode,
        Country = entity.Country,
        IsDefault = entity.IsDefault,
        Label = entity.Label
    };
}

