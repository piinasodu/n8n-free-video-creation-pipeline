# Free Pipeline Setup - PowerShell Version

Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "FREE VIDEO PIPELINE SETUP - POWERSHELL" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""

# Function to check command existence
function Test-CommandExists {
    param($command)
    try {
        if (Get-Command $command -ErrorAction Stop) { return $true }
    }
    catch { return $false }
}

# Check Node.js
Write-Host "[1/4] Checking Node.js..." -ForegroundColor Yellow
if (Test-CommandExists "node") {
    $version = & node --version
    Write-Host "✅ Node.js found: $version" -ForegroundColor Green
} else {
    Write-Host "❌ Node.js not found. Install from: https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Install npm dependencies
Write-Host ""
Write-Host "[2/4] Installing npm dependencies..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ npm install failed" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Dependencies installed" -ForegroundColor Green

# Check Python
Write-Host ""
Write-Host "[3/4] Checking Python..." -ForegroundColor Yellow
if (Test-CommandExists "python") {
    $version = & python --version
    Write-Host "✅ Python found: $version" -ForegroundColor Green
} else {
    Write-Host "❌ Python not found. Install from: https://www.python.org/downloads/" -ForegroundColor Red
    Write-Host "   Make sure to check 'Add Python to PATH'" -ForegroundColor Yellow
    exit 1
}

# Summary
Write-Host ""
Write-Host "============================================================" -ForegroundColor Green
Write-Host "NEXT STEPS:" -ForegroundColor Green
Write-Host "============================================================" -ForegroundColor Green
Write-Host ""
Write-Host "1️⃣  Install Ollama (LLM for ideas & prompts):" -ForegroundColor Cyan
Write-Host "   📥 Download: https://ollama.ai" -ForegroundColor White
Write-Host "   ▶️  Run Command: ollama serve" -ForegroundColor White
Write-Host "   ⬇️  Pull Model: ollama pull mistral" -ForegroundColor White
Write-Host ""

Write-Host "2️⃣  Install Stable Diffusion (Image generation):" -ForegroundColor Cyan
Write-Host "   📥 Download: https://github.com/AUTOMATIC1111/stable-diffusion-webui" -ForegroundColor White
Write-Host "   ▶️  Run: .\\webui-user.bat" -ForegroundColor White
Write-Host ""

Write-Host "3️⃣  Install Piper TTS (Audio/Narration):" -ForegroundColor Cyan
Write-Host "   📦 pip install piper-tts" -ForegroundColor White
Write-Host "   ⬇️  Download voice: piper --download-dir ./models" -ForegroundColor White
Write-Host ""

Write-Host "4️⃣  Verify all tools:" -ForegroundColor Cyan
Write-Host "   node setup/check-tools.js" -ForegroundColor White
Write-Host ""

Write-Host "5️⃣  Test individual scripts:" -ForegroundColor Cyan
Write-Host "   npm run test:ideas" -ForegroundColor White
Write-Host "   npm run test:prompts" -ForegroundColor White
Write-Host "   npm run test:images" -ForegroundColor White
Write-Host "   npm run test:audio" -ForegroundColor White
Write-Host ""

Write-Host "============================================================" -ForegroundColor Green
Write-Host ""
