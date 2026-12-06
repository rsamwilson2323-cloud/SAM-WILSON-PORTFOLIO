@echo off
setlocal
title Sam Wilson Portfolio
cd /d "%~dp0"

echo ==================================================
echo   Sam Wilson Portfolio - setup and launch
echo ==================================================

where node >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Node.js is not installed. Install Node.js 22.12 or newer from https://nodejs.org then run this file again.
  pause
  exit /b 1
)
node -e "const v=process.versions.node.split('.').map(Number);process.exit(v[0]>22||(v[0]===22&&v[1]>=12)?0:1)"
if errorlevel 1 (
  echo [ERROR] Please update Node.js to version 22.12 or newer from https://nodejs.org
  pause
  exit /b 1
)
where npm >nul 2>&1
if errorlevel 1 (
  echo [ERROR] npm is missing. Reinstall Node.js with npm included.
  pause
  exit /b 1
)

echo.
echo [1/2] Downloading required packages (first run can take a few minutes)...
call npm install
if errorlevel 1 (
  echo Retrying with --legacy-peer-deps ...
  call npm install --legacy-peer-deps
  if errorlevel 1 (
    echo [ERROR] Packages could not be installed. Check your internet connection and try again.
    pause
    exit /b 1
  )
)

echo.
echo [2/2] Starting the portfolio in your browser. Keep this window open.
echo       Address: http://127.0.0.1:8080
call npm run dev -- --host 127.0.0.1 --port 8080 --strictPort --open
if errorlevel 1 echo The portfolio stopped with an error. Check the messages above. Port 8080 must be free.
pause
