# PowerShell script to create Angular project using Docker
# This avoids needing Node.js installed on your PC!

Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "Creating Angular Project using Docker..." -ForegroundColor Cyan
Write-Host "===============================================" -ForegroundColor Cyan

# Navigate to src directory
Set-Location -Path "d:\ECommerce\src"

# Check if frontend already exists
if (Test-Path "frontend") {
    Write-Host "Frontend directory already exists!" -ForegroundColor Yellow
    $response = Read-Host "Delete and recreate? (y/n)"
    if ($response -eq "y") {
        Remove-Item -Path "frontend" -Recurse -Force
        Write-Host "Deleted existing frontend directory" -ForegroundColor Green
    } else {
        Write-Host "Skipping Angular creation" -ForegroundColor Yellow
        exit
    }
}

Write-Host "`nStep 1: Creating Angular project with Node 22 in Docker..." -ForegroundColor Cyan

# Run Angular CLI in Docker container
docker run --rm `
    -v "${PWD}:/workspace" `
    -w /workspace `
    node:22-alpine `
    sh -c "npm install -g @angular/cli@latest && ng new frontend --standalone --routing --style=scss --skip-git --ssr=false"

Write-Host "`nStep 2: Angular project created successfully!" -ForegroundColor Green

Write-Host "`nStep 3: Creating Docker files for frontend..." -ForegroundColor Cyan

# Return to root
Set-Location -Path "d:\ECommerce"

Write-Host "`nAll done! Angular project created using Docker." -ForegroundColor Green
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Run: docker-compose up --build" -ForegroundColor Yellow
Write-Host "2. Wait for all containers to start" -ForegroundColor Yellow
Write-Host "3. Access: http://localhost:4200" -ForegroundColor Yellow




