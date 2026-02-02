using ECommerce.Domain.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;

namespace ECommerce.Infrastructure.Data;

public static class DbInitializer
{
    public static async Task InitializeAsync(IServiceProvider serviceProvider)
    {
        using var scope = serviceProvider.CreateScope();
        var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
        var userManager = scope.ServiceProvider.GetRequiredService<UserManager<ApplicationUser>>();
        var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole<Guid>>>();
        var logger = scope.ServiceProvider.GetRequiredService<ILogger<ApplicationDbContext>>();

        try
        {
            // Apply pending migrations
            await context.Database.MigrateAsync();

            // Seed roles
            await SeedRolesAsync(roleManager);

            // Seed admin user
            await SeedAdminUserAsync(userManager);

            // Seed sample categories and products
            await SeedCategoriesAsync(context);
            await SeedProductsAsync(context);

            logger.LogInformation("Database initialization completed successfully.");
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "An error occurred while initializing the database.");
            throw;
        }
    }

    private static async Task SeedRolesAsync(RoleManager<IdentityRole<Guid>> roleManager)
    {
        string[] roles = ["Admin", "Customer"];

        foreach (var role in roles)
        {
            if (!await roleManager.RoleExistsAsync(role))
            {
                await roleManager.CreateAsync(new IdentityRole<Guid>(role));
            }
        }
    }

    private static async Task SeedAdminUserAsync(UserManager<ApplicationUser> userManager)
    {
        const string adminEmail = "admin@ecommerce.com";
        const string adminPassword = "Admin@123!";

        var adminUser = await userManager.FindByEmailAsync(adminEmail);
        if (adminUser == null)
        {
            adminUser = new ApplicationUser
            {
                UserName = adminEmail,
                Email = adminEmail,
                FirstName = "System",
                LastName = "Admin",
                EmailConfirmed = true,
                IsActive = true
            };

            var result = await userManager.CreateAsync(adminUser, adminPassword);
            if (result.Succeeded)
            {
                await userManager.AddToRoleAsync(adminUser, "Admin");
            }
        }
    }

    private static async Task SeedCategoriesAsync(ApplicationDbContext context)
    {
        if (await context.Categories.AnyAsync())
            return;

        var categories = new List<Category>
        {
            new() { Name = "Electronics", Description = "Electronic devices and accessories", DisplayOrder = 1 },
            new() { Name = "Clothing", Description = "Fashion and apparel", DisplayOrder = 2 },
            new() { Name = "Home & Garden", Description = "Home decor and garden supplies", DisplayOrder = 3 },
            new() { Name = "Sports & Outdoors", Description = "Sports equipment and outdoor gear", DisplayOrder = 4 },
            new() { Name = "Books", Description = "Books and publications", DisplayOrder = 5 }
        };

        context.Categories.AddRange(categories);
        await context.SaveChangesAsync();

        // Add subcategories
        var electronics = await context.Categories.FirstAsync(c => c.Name == "Electronics");
        var clothing = await context.Categories.FirstAsync(c => c.Name == "Clothing");

        var subcategories = new List<Category>
        {
            new() { Name = "Smartphones", Description = "Mobile phones and accessories", ParentCategoryId = electronics.Id, DisplayOrder = 1 },
            new() { Name = "Laptops", Description = "Laptops and notebooks", ParentCategoryId = electronics.Id, DisplayOrder = 2 },
            new() { Name = "Audio", Description = "Headphones and speakers", ParentCategoryId = electronics.Id, DisplayOrder = 3 },
            new() { Name = "Men's Clothing", Description = "Clothing for men", ParentCategoryId = clothing.Id, DisplayOrder = 1 },
            new() { Name = "Women's Clothing", Description = "Clothing for women", ParentCategoryId = clothing.Id, DisplayOrder = 2 }
        };

        context.Categories.AddRange(subcategories);
        await context.SaveChangesAsync();
    }

    private static async Task SeedProductsAsync(ApplicationDbContext context)
    {
        if (await context.Products.AnyAsync())
            return;

        var smartphones = await context.Categories.FirstAsync(c => c.Name == "Smartphones");
        var laptops = await context.Categories.FirstAsync(c => c.Name == "Laptops");
        var audio = await context.Categories.FirstAsync(c => c.Name == "Audio");

        var products = new List<Product>
        {
            new()
            {
                Name = "iPhone 15 Pro",
                Description = "Apple's latest flagship smartphone with A17 Pro chip, titanium design, and advanced camera system.",
                ShortDescription = "Apple's flagship smartphone",
                Price = 999.99m,
                CompareAtPrice = 1099.99m,
                StockQuantity = 50,
                SKU = "IPHONE-15-PRO",
                CategoryId = smartphones.Id,
                IsFeatured = true,
                Weight = 0.187m
            },
            new()
            {
                Name = "Samsung Galaxy S24 Ultra",
                Description = "Samsung's premium smartphone with AI features, S Pen, and 200MP camera.",
                ShortDescription = "Samsung's flagship with AI",
                Price = 1199.99m,
                StockQuantity = 35,
                SKU = "SAMSUNG-S24-ULTRA",
                CategoryId = smartphones.Id,
                IsFeatured = true,
                Weight = 0.232m
            },
            new()
            {
                Name = "MacBook Pro 16-inch",
                Description = "Apple MacBook Pro with M3 Pro chip, 18GB RAM, and 512GB SSD. Perfect for professionals.",
                ShortDescription = "Pro laptop with M3 chip",
                Price = 2499.99m,
                StockQuantity = 25,
                SKU = "MBP-16-M3",
                CategoryId = laptops.Id,
                IsFeatured = true,
                Weight = 2.14m
            },
            new()
            {
                Name = "Dell XPS 15",
                Description = "Dell XPS 15 with Intel Core i7, 16GB RAM, and stunning OLED display.",
                ShortDescription = "Premium Windows laptop",
                Price = 1799.99m,
                StockQuantity = 20,
                SKU = "DELL-XPS-15",
                CategoryId = laptops.Id,
                Weight = 1.86m
            },
            new()
            {
                Name = "Sony WH-1000XM5",
                Description = "Industry-leading noise canceling headphones with exceptional sound quality.",
                ShortDescription = "Premium noise-canceling headphones",
                Price = 349.99m,
                CompareAtPrice = 399.99m,
                StockQuantity = 100,
                SKU = "SONY-WH1000XM5",
                CategoryId = audio.Id,
                IsFeatured = true,
                Weight = 0.25m
            },
            new()
            {
                Name = "AirPods Pro 2",
                Description = "Apple AirPods Pro with active noise cancellation and adaptive transparency.",
                ShortDescription = "Apple's premium earbuds",
                Price = 249.99m,
                StockQuantity = 150,
                SKU = "AIRPODS-PRO-2",
                CategoryId = audio.Id,
                Weight = 0.051m
            }
        };

        context.Products.AddRange(products);
        await context.SaveChangesAsync();

        // Add product images
        var savedProducts = await context.Products.ToListAsync();
        var images = savedProducts.Select(p => new ProductImage
        {
            ProductId = p.Id,
            ImageUrl = $"/images/products/{p.SKU?.ToLower()}.jpg",
            AltText = p.Name,
            DisplayOrder = 1,
            IsPrimary = true
        }).ToList();

        context.ProductImages.AddRange(images);
        await context.SaveChangesAsync();
    }
}










