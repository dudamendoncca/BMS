Set-Location $PSScriptRoot

if (-not (Test-Path "public\dist\assets\main.js")) {
    Write-Host "Compilando frontend..." -ForegroundColor Yellow
    npm run build
}

Write-Host ""
Write-Host "  BM Control Panel" -ForegroundColor Green
Write-Host "  http://localhost:8080" -ForegroundColor Cyan
Write-Host ""
Write-Host "  Mantenha o AdsPower aberto para controlar perfis." -ForegroundColor Gray
Write-Host "  Pressione Ctrl+C para parar." -ForegroundColor Gray
Write-Host ""

php -S localhost:8080 -t public public/router.php
