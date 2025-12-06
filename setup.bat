@echo off
echo Installing dependencies for QR Code Generator...
cd /d "%~dp0"
echo Current directory: %CD%
echo Checking for package.json...
if exist package.json (
    echo package.json found!
    call npm install
    if %errorlevel% neq 0 (
        echo Error installing dependencies!
        pause
        exit /b 1
    )
    echo.
    echo Dependencies installed successfully!
    echo.
    echo Files in directory:
    dir /b
    echo.
    echo To start the development server, run:
    echo npm start
) else (
    echo package.json not found in current directory!
    echo Current directory: %CD%
    dir /b
)
echo.
pause