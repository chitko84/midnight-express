@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 echo Node.js 18 or newer is required. Install it from https://nodejs.org/
 pause
 exit /b 1
)
start "Midnight Express Server" cmd /k "node server.mjs"
timeout /t 2 /nobreak >nul
start "" "http://localhost:4173"
