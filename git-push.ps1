# Git Push Script for WORLD-Times
# Run: .\git-push.ps1

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host "Initializing git repository..." -ForegroundColor Cyan
git init

Write-Host "Adding all files..." -ForegroundColor Cyan
git add .

Write-Host "Committing changes..." -ForegroundColor Cyan
git commit -m "Add World Time web application

- Beautiful UI with soft colors and decorative flower borders
- Country dropdown with 26+ timezones (India, USA, UK, Japan, Dubai, etc.)
- Large digital clock updating every second using Intl.DateTimeFormat
- No external APIs - uses built-in JavaScript timezone support
- Responsive design for mobile and desktop
- Includes verification tests and documentation"

Write-Host "Setting branch to main..." -ForegroundColor Cyan
git branch -M main

Write-Host "Adding remote origin..." -ForegroundColor Cyan
git remote remove origin 2>$null
git remote add origin https://github.com/niranjannhiremath30-create/WORLD-Times.git

Write-Host "Pushing to GitHub..." -ForegroundColor Cyan
git push -u origin main

Write-Host "`nSuccess! Code pushed to GitHub." -ForegroundColor Green
Write-Host "Repository: https://github.com/niranjannhiremath30-create/WORLD-Times" -ForegroundColor Green
