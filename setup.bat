@echo off
REM This batch file installs npm dependencies bypassing PowerShell execution policy

cd /d "C:\Users\Sudo\Documents\SudoV.1.2\backend"

echo ========================================
echo Backend Installation Script
echo ========================================
echo.
echo Current directory: %cd%
echo.

REM Check if node_modules exists
if exist node_modules (
    echo Removing old node_modules...
    rmdir /s /q node_modules
)

REM Check if package-lock.json exists
if exist package-lock.json (
    echo Removing old package-lock.json...
    del package-lock.json
)

echo.
echo Installing packages (this may take 2-3 minutes)...
echo.

REM Install dependencies
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: npm install failed
    echo Please check your npm installation and try again
    pause
    exit /b 1
)

echo.
echo ========================================
echo Installation Complete!
echo ========================================
echo.
echo You can now run: npm start
echo.
pause
