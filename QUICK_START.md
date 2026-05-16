# QUICK START - 10 MINUTES TO FREE VIDEO GENERATION

## 🎯 Goal
Set up everything needed to generate videos completely free in 10 minutes.

---

## ✅ Pre-Flight Checklist

Make sure you have these installed:
- [ ] **Node.js** (v18+) - https://nodejs.org/
- [ ] **Python** (3.8+) - https://www.python.org/
- [ ] **10GB+ free disk space**
- [ ] **8GB+ RAM** (GPU optional but recommended)

Check:
```powershell
node --version      # Should be v18+
python --version    # Should be 3.8+
```

---

## 🚀 INSTALLATION (Choose ONE Path)

### PATH 1: Automatic Setup (Easiest)

```powershell
# Navigate to this folder
cd d:\n8n\free-pipeline-setup

# Run setup script
.\setup\setup-windows.ps1

# Follow prompts to download:
# 1. Ollama (LLM)
# 2. Stable Diffusion (Images)
# 3. Piper TTS (Audio)
```

**Time: 5-10 minutes** (not including tool downloads)

### PATH 2: Manual Setup (Control Freak)

#### 1. Install Node Dependencies (1 min)
```powershell
cd d:\n8n\free-pipeline-setup
npm install
```

#### 2. Download & Start Ollama (5 min)
```powershell
# Download: https://ollama.ai
# After install, in one terminal:
ollama serve

# In another terminal:
ollama pull mistral    # ~5GB download
```

#### 3. Download & Start Stable Diffusion (2 min)
```powershell
# Download: https://github.com/AUTOMATIC1111/stable-diffusion-webui
# Extract to: C:\stable-diffusion-webui
# Then run:
cd C:\stable-diffusion-webui
.\webui-user.bat       # ~8GB download on first run

# Visit: http://localhost:7860
```

#### 4. Install Piper TTS (1 min)
```powershell
pip install piper-tts
```

#### 5. Install FFmpeg (1 min)
```powershell
# Option A: Chocolatey (easiest)
choco install ffmpeg

# Option B: Download from https://ffmpeg.org/
```

---

## ✅ Verify It Works

```powershell
cd d:\n8n\free-pipeline-setup

node setup/check-tools.js

# Expected output:
# ✅ RUNNING    Ollama (LLM)
# ✅ RUNNING    Stable Diffusion WebUI
# ✅ INSTALLED  Piper TTS
# ✅ INSTALLED  FFmpeg
```

**If all green ✅ → You're ready!**

---

## 🧪 Quick Tests (Optional)

### Test Ideas Generation
```powershell
npm run test:ideas
# Output: 10 video concepts (10-20 seconds)
```

### Test Image Generation
```powershell
npm run test:images
# Output: Images in ./frames/ (30-120 seconds)
# First run caches model, then it's faster
```

### Test Audio Generation
```powershell
npm run test:audio
# Output: Audio file in ./audio/ (<5 seconds)
```

---

## 📖 Next Steps

1. ✅ All tools installed and verified?
2. 📖 Read [FREE_PIPELINE_GUIDE.md](FREE_PIPELINE_GUIDE.md) - Complete guide
3. 🔧 Read [.env.example](.env.example) - Customize if needed
4. 🎬 Integrate with n8n workflow (instructions in guide)
5. 🚀 Start generating videos!

---

## 🆘 Quick Troubleshooting

| Error | Solution |
|-------|----------|
| "Ollama is not running" | `ollama serve` |
| "Can't connect to Stable Diffusion" | Run `.\webui-user.bat` in SD folder |
| "Piper command not found" | `pip install piper-tts` |
| "Out of memory" | See [FREE_PIPELINE_GUIDE.md](FREE_PIPELINE_GUIDE.md#performance-tips) |

---

## 💾 Disk Space by Component

| Component | Size |
|-----------|------|
| Ollama + mistral | 5GB |
| Stable Diffusion | 15GB |
| Piper TTS | 50MB |
| Node modules | 500MB |
| **TOTAL** | **~21GB** |

---

## 🎬 You're Ready!

All set to generate unlimited videos for **FREE**!

Next: Read [FREE_PIPELINE_GUIDE.md](FREE_PIPELINE_GUIDE.md) for detailed instructions on integration with n8n.

---

**Questions?** → See [README.md](README.md#-troubleshooting)
