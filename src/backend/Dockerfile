# ===========================================================================
# STAGE 1: Build .NET Application
# ===========================================================================
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build

# Set working directory
WORKDIR /src

# Copy solution file
COPY ECommerce.sln ./

# Copy project files (for dependency restoration)
COPY ECommerce.API/ECommerce.API.csproj ECommerce.API/
COPY ECommerce.Application/ECommerce.Application.csproj ECommerce.Application/
COPY ECommerce.Domain/ECommerce.Domain.csproj ECommerce.Domain/
COPY ECommerce.Infrastructure/ECommerce.Infrastructure.csproj ECommerce.Infrastructure/

# Restore NuGet packages
# This layer is cached unless project files change
RUN dotnet restore

# Copy entire source code
COPY . .

# Build the application
WORKDIR /src/ECommerce.API
RUN dotnet build -c Release -o /app/build

# ===========================================================================
# STAGE 2: Publish (Optimized Release Build)
# ===========================================================================
FROM build AS publish
RUN dotnet publish -c Release -o /app/publish /p:UseAppHost=false

# ===========================================================================
# STAGE 3: Runtime (Final Small Image)
# ===========================================================================
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final

# Install curl for health checks
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy published application from previous stage
COPY --from=publish /app/publish .

# Expose ports
EXPOSE 8080

# Set environment variables
ENV ASPNETCORE_URLS=http://+:8080
ENV ASPNETCORE_ENVIRONMENT=Development

# Run the application
ENTRYPOINT ["dotnet", "ECommerce.API.dll"]




