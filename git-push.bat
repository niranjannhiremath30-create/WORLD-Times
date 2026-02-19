@echo off
REM Git Push Script for WORLD-Times
REM Run: git-push.bat

cd /d "%~dp0"

echo Initializing git repository...
git init

echo Adding all files...
git add .

echo Committing changes...
git commit -m "Add World Time web application - Beautiful UI with soft colors and decorative flower borders - Country dropdown with 26+ timezones - Large digital clock updating every second using Intl.DateTimeFormat - No external APIs - Responsive design"

echo Setting branch to main...
git branch -M main

echo Adding remote origin...
git remote remove origin 2>nul
git remote add origin https://github.com/niranjannhiremath30-create/WORLD-Times.git

echo Pushing to GitHub...
git push -u origin main

echo.
echo Success! Code pushed to GitHub.
echo Repository: https://github.com/niranjannhiremath30-create/WORLD-Times
pause
