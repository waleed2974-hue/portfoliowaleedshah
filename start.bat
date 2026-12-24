@echo off
rem Double-click to install, build and start the site.
title Waleed Portfolio
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 goto nonode
node -e "const [a,b]=process.versions.node.split('.').map(Number);process.exit(a*100+b>=2009?0:1)"
if errorlevel 1 goto nonode

echo.
echo [1/3] Checking packages. The first run can take a few minutes.
call npm install --no-audit --no-fund
if errorlevel 1 goto failed

node scripts/setup-env.mjs
if errorlevel 1 goto failed

echo.
echo [2/3] Building the site
call npm run build
if errorlevel 1 goto failed

echo.
echo [3/3] Starting http://localhost:3000
echo Keep this window open. Press Ctrl+C to stop the site.
start "" /min cmd /c "timeout /t 4 /nobreak >nul & start http://localhost:3000"
call npm run start
if errorlevel 1 goto failed
goto end

:nonode
echo.
echo Node.js 20.9 or newer is needed. Get the LTS version from https://nodejs.org
echo Then run this file again.
goto end

:failed
echo.
echo Something went wrong. Read the first error above.
echo If the build could not fetch fonts, check your internet connection.
echo If port 3000 is in use, close the other window that is running the site.

:end
echo.
pause
