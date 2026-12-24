@echo off
rem Creates the database tables and the admin account, or resets the login.
title Waleed Portfolio: dashboard setup
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 goto nonode
if exist node_modules goto installed
call npm install --no-audit --no-fund
if errorlevel 1 goto failed
:installed
node scripts/setup-env.mjs
if errorlevel 1 goto failed

node --env-file=.env.local -e "process.exit(process.env.DATABASE_URL&&process.env.DATABASE_URL_UNPOOLED&&process.env.ADMIN_EMAIL?0:1)"
if errorlevel 1 goto settings

echo.
echo This makes a NEW admin password. If you already have an account, it also
echo signs out every device and turns two-step login off until you set it up again.
echo Close this window to stop, or
pause

echo.
echo [1/2] Creating the database tables
call npm run db:migrate
if errorlevel 1 goto failed
echo.
echo [2/2] Creating the admin account
call npm run admin
if errorlevel 1 goto failed
echo.
echo Done. Copy the password above into a password manager now.
echo Then run start.bat and open http://localhost:3000/admin
goto end

:settings
echo.
echo Fill in DATABASE_URL, DATABASE_URL_UNPOOLED and ADMIN_EMAIL in the file
echo that opens now. Save it, then run this file again. README.md has the steps.
start "" notepad .env.local
goto end

:nonode
echo Node.js is needed. Get the LTS version from https://nodejs.org
goto end

:failed
echo.
echo Something went wrong. Read the first error above.

:end
echo.
pause
