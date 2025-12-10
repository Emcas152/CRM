<#
Install Angular Material v20 (compatible con Angular 20.x)

Usage: run in PowerShell from the frontend folder:
  cd 'C:\Users\edwin\Desktop\CRM\frontend'
  .\install-material.ps1

The script will:
- remove node_modules and package-lock.json
- clear npm cache
- try to install @angular/material, @angular/cdk and @angular/animations v20.x
- if the first attempt fails, retry with --legacy-peer-deps
- write logs: install-material.log and install-material-legacy.log
#>

Write-Host "Starting Angular Material install helper..." -ForegroundColor Cyan

$here = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $here

Write-Host "Checking Node and npm versions..."
& node -v 2>$null; if ($LASTEXITCODE -ne 0) { Write-Host "Node not found in PATH. Install Node 18+ and try again." -ForegroundColor Red; exit 1 }
& npm -v

Write-Host "Removing node_modules and package-lock.json (if present)..."
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue

Write-Host "Cleaning npm cache (force)..."
npm cache clean --force

$pkgs = "@angular/material@^20.3.7 @angular/cdk@^20.3.7 @angular/animations@^20.3.7"
Write-Host "Installing packages: $pkgs"

Write-Host "Running: npm install $pkgs"
npm install @angular/material@^20.3.7 @angular/cdk@^20.3.7 @angular/animations@^20.3.7 2>&1 | Tee-Object install-material.log

if ($LASTEXITCODE -ne 0) {
    Write-Host "First install attempt failed. Retrying with --legacy-peer-deps..." -ForegroundColor Yellow
    npm install @angular/material@^20.3.7 @angular/cdk@^20.3.7 @angular/animations@^20.3.7 --legacy-peer-deps 2>&1 | Tee-Object install-material-legacy.log
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Install failed even with --legacy-peer-deps. Check logs: install-material.log and install-material-legacy.log" -ForegroundColor Red
        Write-Host "You can paste the logs here and I will help debug further." -ForegroundColor Cyan
        exit $LASTEXITCODE
    } else {
        Write-Host "Installed with --legacy-peer-deps. Review install-material-legacy.log for details." -ForegroundColor Green
    }
} else {
    Write-Host "Installed successfully. See install-material.log for details." -ForegroundColor Green
}

Write-Host "Ensure you added the Material theme to angular.json (already done by repo). Then run:
  npx ng serve --open
" -ForegroundColor Cyan

exit 0
