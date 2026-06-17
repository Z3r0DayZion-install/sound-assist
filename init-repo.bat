@echo off
cd /d "%~dp0"
git init
git add .
git commit -m "Initial commit: Android weather app (Expo/React Native)"
echo.
echo Done. Run "git log" to confirm the commit.
pause
