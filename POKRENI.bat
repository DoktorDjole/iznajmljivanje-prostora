@echo off
title Iznajmljivanje Prostora - Server
echo.
echo ============================================
echo   Iznajmljivanje Prostora - Pokretanje
echo ============================================
echo.

:: Putanja do portable Node.js
set NODE_PATH=%~dp0nodejs\node-v22.15.0-win-x64
set PATH=%NODE_PATH%;%PATH%

:: Provera da li node postoji
if not exist "%NODE_PATH%\node.exe" (
    echo [GRESKA] Node.js nije pronadjen!
    echo Ocekivana putanja: %NODE_PATH%\node.exe
    pause
    exit /b 1
)

echo [OK] Node.js pronadjen: %NODE_PATH%\node.exe
echo.

:: Instalacija npm paketa ako ne postoji node_modules
if not exist "%~dp0server\node_modules" (
    echo [INFO] Instaliranje npm paketa...
    cd /d "%~dp0server"
    "%NODE_PATH%\npm.cmd" install
    echo.
)

:: Pokretanje servera
echo [INFO] Pokretanje servera...
echo [INFO] Otvorite u browseru: http://localhost:3000
echo.
echo Pritisnite Ctrl+C da zaustavite server.
echo ============================================
echo.

cd /d "%~dp0server"
"%NODE_PATH%\node.exe" server.js

pause
