# Push World Time app to GitHub
# Run: .\push-to-github.ps1

Set-Location $PSScriptRoot

git init
git add .
git commit -m "Add World Time web app - live global clock

- Beautiful UI with soft colors and flower border designs
- Country dropdown with 26+ timezones (India, USA, UK, Japan, Dubai, etc.)
- Large digital clock updating every second
- Uses Intl.DateTimeFormat - no external APIs, never fails
- Responsive design for mobile and desktop"

git branch -M main
git remote remove origin 2>$null
git remote add origin https://github.com/niranjannhiremath30-create/WORLD-Times.git
git push -u origin main
