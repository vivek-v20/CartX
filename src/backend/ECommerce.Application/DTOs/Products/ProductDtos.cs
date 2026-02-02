using ECommerce.Domain.Entities;

namespace ECommerce.Application.DTOs.Products;

/// <summary>
/// Lightweight product DTO for list views.
/// </summary>
public class ProductListItemDto
{
    public int Id { get; init; }
    public string Name { get; init; } = string.Empty;
    public string? ShortDescription { get; init; }
    public decimal Price { get; init; }
    public decimal? CompareAtPrice { get; init; }
    public bool InStock { get; init; }
    public bool IsFeatured { get; init; }
    public int CategoryId { get; init; }
    public string CategoryName { get; init; } = string.Empty;
    public string? PrimaryImageUrl { get; init; }
}

/// <summary>
/// Detailed product DTO for product detail page.
/// For now this matches list DTO but leaves space for expansion.
/// </summary>
public class ProductDetailDto : ProductListItemDto
{
    public string Description { get; init; } = string.Empty;
    public IEnumerable<string> ImageUrls { get; init; } = Array.Empty<string>();
}

/// <summary>
/// Query parameters for product list.
/// </summary>
public class ProductQueryDto
{
    public int PageNumber { get; init; } = 1;
    public int PageSize { get; init; } = 10;
    public int? CategoryId { get; init; }
    public string? Search { get; init; }
}

