@echo off
REM ============================================================
REM FREE PIPELINE SETUP - WINDOWS BATCH SCRIPT
REM ============================================================
REM This script automates the setup of all free, local tools
REM ============================================================

setlocal enabledelayedexpansion

echo.
echo ============================================================
echo FREE VIDEO PIPELINE SETUP
echo ============================================================
echo.

REM Check if Node.js is installed
echo [1/5] Checking Node.js...
node --version > nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js not found. Install from: https://nodejs.org/
    exit /b 1
)
echo ✅ Node.js found

REM Install npm dependencies
echo.
echo [2/5] Installing npm dependencies...
call npm install
if errorlevel 1 (
    echo ❌ npm install failed
    exit /b 1
)
echo ✅ Dependencies installed

REM Check Python (required for Piper TTS)
echo.
echo [3/5] Checking Python...
python --version > nul 2>&1
if errorlevel 1 (
    echo ❌ Python not found. Install from: https://www.python.org/downloads/
    echo    Make sure to check "Add Python to PATH"
    exit /b 1
)
echo ✅ Python found

REM Show tool check command
echo.
echo [4/5] Ready to check all tools...
echo.
echo.
echo ============================================================
echo NEXT STEPS:
echo ============================================================
echo.
echo 1. Install Ollama (for idea + prompt generation):
echo    Download: https://ollama.ai
echo    Then run: ollama serve
echo    In another terminal: ollama pull mistral
echo.
echo 2. Install Stable Diffusion (for image generation):
echo    Download: https://github.com/AUTOMATIC1111/stable-diffusion-webui
echo    Run: .\webui-user.bat
echo.
echo 3. Install Piper TTS (for audio generation):
echo    In PowerShell or CMD: pip install piper-tts
echo    Then: piper --download-dir ./models
echo.
echo 4. Verify all tools are running:
echo    node setup/check-tools.js
echo.
echo 5. Test individual components:
echo    npm run test:ideas
echo    npm run test:prompts
echo    npm run test:images
echo    npm run test:audio
echo.
echo ============================================================
echo.

pause
