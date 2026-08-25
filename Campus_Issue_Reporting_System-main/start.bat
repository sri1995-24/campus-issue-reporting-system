@echo off
echo Starting Smart Campus Issue Reporting System...
echo.

:: Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

:: Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: npm is not installed or not in PATH
    pause
    exit /b 1
)

:: Install backend dependencies if node_modules doesn't exist
if not exist "smart-campus-backend\node_modules" (
    echo Installing backend dependencies...
    cd smart-campus-backend
    call npm install
    cd ..
)

:: Install frontend dependencies if node_modules doesn't exist
if not exist "smart-campus-frontend\node_modules" (
    echo Installing frontend dependencies...
    cd smart-campus-frontend
    call npm install
    cd ..
)

echo.
echo Starting services...
echo.
echo Make sure MongoDB is running (mongod command or MongoDB service)
echo.

:: Start backend in new window
start cmd /k "cd smart-campus-backend && npm run dev"

:: Wait a bit for backend to start
timeout /t 3 /nobreak

:: Start frontend in new window
start cmd /k "cd smart-campus-frontend && npm run dev"

echo.
echo Services started!
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Press Ctrl+C in each terminal to stop the servers
pause
