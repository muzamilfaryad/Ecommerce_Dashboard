# E-commerce Dashboard Startup Script
# This script starts the React development server

Write-Host "🛒 E-commerce Dashboard Startup" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Navigate to project directory
$projectPath = $PSScriptRoot
if (-not $projectPath) {
    $projectPath = "c:\Users\Lenovo\Desktop\Uploads\ecommerce-dashboard"
}

Write-Host "📁 Project Path: $projectPath" -ForegroundColor Yellow
Set-Location $projectPath

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "⚠️  node_modules not found" -ForegroundColor Red
    Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
    Write-Host ""
    
    # Try to install with workaround for Java error
    npm install --legacy-peer-deps --ignore-scripts
}

Write-Host ""
Write-Host "🚀 Starting development server..." -ForegroundColor Green
Write-Host ""
Write-Host "📝 Note: You may see a Java-related warning. This is expected and can be ignored." -ForegroundColor DarkGray
Write-Host "         The application should start successfully despite this warning." -ForegroundColor DarkGray
Write-Host ""
Write-Host "🌐 The app will open at: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "⏱️  Please wait while the server compiles..." -ForegroundColor Yellow
Write-Host ""

# Start the development server
$env:BROWSER = "none"
npm start
