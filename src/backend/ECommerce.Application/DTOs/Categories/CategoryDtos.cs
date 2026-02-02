namespace ECommerce.Application.DTOs.Categories;

/// <summary>
/// Basic category DTO.
/// </summary>
public class CategoryDto
{
    public int Id { get; init; }
    public string Name { get; init; } = string.Empty;
    public string? Description { get; init; }
    public int? ParentCategoryId { get; init; }
    public int DisplayOrder { get; init; }
}

/// <summary>
/// Category node with children for building a hierarchy tree.
/// </summary>
public class CategoryTreeDto : CategoryDto
{
    public IList<CategoryTreeDto> Children { get; init; } = new List<CategoryTreeDto>();
}

