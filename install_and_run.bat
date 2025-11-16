@echo off
cd /d "C:\Users\Sudo\Documents\SudoV.1.2\backend"
echo Installing npm dependencies...
call npm install
echo.
echo Installation complete!
echo.
echo Starting backend server...
call npm start
pause
