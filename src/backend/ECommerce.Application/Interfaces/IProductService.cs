using ECommerce.Application.DTOs.Common;
using ECommerce.Application.DTOs.Categories;
using ECommerce.Application.DTOs.Products;

namespace ECommerce.Application.Interfaces;

public interface IProductService
{
    Task<PagedResultDto<ProductListItemDto>> GetProductsAsync(ProductQueryDto query, CancellationToken cancellationToken = default);
    Task<ProductDetailDto?> GetProductByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<CategoryTreeDto>> GetCategoryTreeAsync(CancellationToken cancellationToken = default);
}

