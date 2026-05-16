# 🚀 FREE VIDEO PIPELINE - COMPLETE GUIDE

**Zero API Costs - Generate 3D Animated Videos Without Spending a Dollar**

This guide walks you through setting up a completely free, local video generation pipeline using:
- **Ollama** - Local LLM (OpenAI replacement)
- **Stable Diffusion** - Local AI image generation (DALL-E replacement)
- **Piper TTS** - Local text-to-speech (ElevenLabs replacement)
- **FFmpeg** - Video assembly

---

## 📊 Space & Resource Requirements

| Component | Disk Space | RAM | GPU (Optional) | Time to Setup |
|-----------|-----------|-----|---|---|
| **Ollama + mistral** | 5GB | 4-8GB | Not needed | 15 min |
| **Stable Diffusion** | 15GB | 6-8GB | 4GB+ VRAM | 30 min |
| **Piper TTS** | 50MB | 1GB | Not needed | 5 min |
| **FFmpeg** | 500MB | 1GB | Optional | 5 min |
| **TOTAL** | **~21GB** | **8-16GB** | **Optional** | **~1 hour** |

---

## 🎯 QUICK START (5 Steps)

### Step 1: Verify Prerequisites

```powershell
# Check Node.js (v18+)
node --version

# Check Python (3.8+)
python --version

# If missing, install from:
# - Node.js: https://nodejs.org/
# - Python: https://www.python.org/download
```

### Step 2: Run Setup Script

```powershell
# Navigate to free-pipeline-setup folder
cd d:\n8n\free-pipeline-setup

# Run setup (Windows Batch)
.\setup\setup-windows.bat

# OR PowerShell
.\setup\setup-windows.ps1
```

Expected output:
```
✅ Node.js found
✅ Dependencies installed
✅ Python found
```

### Step 3: Install Ollama (LLM)

**Option A: GUI Installer (Easiest)**
1. Go to https://ollama.ai
2. Download and run Windows installer
3. It will install and auto-start

**Option B: Manual**
```powershell
# After installing, confirm it works:
ollama --version
# Output: ollama version 0.x.x
```

**Option C: Docker**
```powershell
docker run -d -p 11434:11434 ollama/ollama
```

Then download a model:
```powershell
ollama pull mistral
# Downloads: 4.7GB
# This is one-time, then model stays cached
```

Verify it's running:
```powershell
# Should respond quickly
curl http://localhost:11434/api/tags
```

### Step 4: Install Stable Diffusion (Image Generation)

**Option A: Automatic1111 WebUI (Recommended for Windows)**

1. Go to: https://github.com/AUTOMATIC1111/stable-diffusion-webui
2. Click **Code** → **Download ZIP**
3. Extract to a folder (e.g., `C:\stable-diffusion-webui`)
4. Run: `webui-user.bat`

First run takes 5-10 min (~8GB download).

When ready, visit: http://localhost:7860

**Option B: ComfyUI (More advanced, faster)**

1. Go to: https://github.com/comfyanonymous/ComfyUI
2. Download ZIP and extract
3. Run: `python main.py`
4. Visit: http://localhost:8188

**Option C: Docker Compose**

```yaml
# docker-compose.yml
version: '3'
services:
  stable-diffusion:
    image: ghcr.io/absolute-zero/sd-webui:latest
    ports:
      - "7860:7860"
    volumes:
      - ./models:/root/stable-diffusion-webui/models
```

Then: `docker-compose up`

After first start, verify:
```powershell
# Should return list of available models
curl http://localhost:7860/sdapi/v1/sd-models
```

### Step 5: Install Piper TTS (Audio/Narration)

```powershell
# Install Python package
pip install piper-tts

# Download voice model (one-time, ~50MB):
# This will auto-download on first use, or manual:
piper --download-dir ./models

# Test it works:
echo "Hello world" | piper --model en_US-lessac-medium --output-file test.wav
```

---

## ✅ Verify Everything Works

```powershell
cd d:\n8n\free-pipeline-setup

# Run tool checker
node setup/check-tools.js

# Example output:
# ✅ RUNNING    Ollama
# ✅ RUNNING    Stable Diffusion
# ✅ INSTALLED  Piper TTS
# ✅ INSTALLED  FFmpeg
```

---

## 🧪 Test Individual Components

### Test 1: Idea Generation (Ollama)

```powershell
npm run test:ideas

# Expected output:
# [INFO] Generating 10 video ideas...
# [SUCCESS] Generated 10 video ideas
# [
#   "A mysterious figure discovers an ancient artifact",
#   "Portal opens to an alien dimension..."
# ]
```

If it fails:
- Check Ollama is running: `ollama serve`
- Check endpoint: `curl http://localhost:11434/api/tags`

### Test 2: Prompt Generation

```powershell
npm run test:prompts

# Expected output:
# [
#   "A cinematic 3D render of a mysterious figure...",
#   ...
# ]
```

### Test 3: Image Generation

```powershell
npm run test:images

# First run takes 30-60 seconds
# Creates: ./frames/frame_001.png, etc.
```

If it fails:
- Check SD is running: http://localhost:7860
- Check API: `curl http://localhost:7860/sdapi/v1/sd-models`

### Test 4: Audio Generation

```powershell
npm run test:audio

# Creates: ./audio/narration_*.wav
# Listen to the file - should sound natural!
```

---

## 🔧 Configuration

Edit `.env` to customize:

```bash
# Use a faster model (less accurate but 5x faster)
OLLAMA_MODEL=neural-chat

# Use ComfyUI instead of Automatic1111
SD_ENDPOINT=http://localhost:8188
SD_TYPE=comfyui

# Use different voice
VOICE_MODEL=en_GB-alan-medium
```

See [.env.example](.env.example) for all options.

---

## 🚨 Troubleshooting

### "Ollama is not running"

```powershell
# Windows GUI: Should auto-start after install
# Manual start:
ollama serve

# Docker:
docker run -d -p 11434:11434 ollama/ollama
ollama pull mistral
```

### "CUDA out of memory" (Stable Diffusion)

If getting CUDA errors:
1. Reduce steps: Change `steps: 20` to `steps: 15`
2. Use CPU: In Stable Diffusion settings, select CPU
3. Reduce resolution: Change `512x512` to `384x384`

### "Piper command not found"

```powershell
# Reinstall:
pip uninstall piper-tts
pip install piper-tts

# Or use full path:
# Update .env: PIPER_CMD=C:\Users\YOUR_NAME\AppData\Local\Programs\Python\Python311\Scripts\piper.exe
```

### "Image generation is slow"

Slow is normal (20-60 sec per image):
- GPU: Much faster (4-20 sec)
- CPU: Expect 60-180 sec

### "Scripts say 'connection refused'"

Make sure all 3 services are running:

```powershell
# Terminal 1: Ollama
ollama serve

# Terminal 2: Stable Diffusion (in SD folder)
.\webui-user.bat

# Terminal 3: Your scripts
node scripts/idea-generator.js
```

---

## 💡 Integration with n8n Workflow

To use these free scripts in your n8n workflow:

1. Update the workflow nodes to point to free-pipeline-setup:

```json
{
  "name": "Generate Ideas (Free)",
  "type": "n8n-nodes-base.executeCommand",
  "parameters": {
    "command": "cd d:\\n8n\\free-pipeline-setup && node scripts/idea-generator.js"
  }
}
```

2. Or use HTTP requests:

```json
{
  "name": "Generate Images (Free)",
  "type": "n8n-nodes-base.httpRequest",
  "parameters": {
    "url": "http://localhost:7860/sdapi/v1/txt2img",
    "method": "POST",
    "body": {
      "prompt": "{{$json.imagePrompt}}",
      "steps": 20
    }
  }
}
```

---

## ⚡ Performance Tips

### Make Image Generation Faster

```javascript
// In image-generator.js, lower these values:
steps: 15,        // Default 20, lower = faster
width: 384,       // Default 512
height: 384,      // Default 512
```

Result: 2-3x faster, slightly lower quality.

### Make LLM Faster

```bash
# Use faster, smaller model
OLLAMA_MODEL=neural-chat  # 7B, very fast
# Instead of:
OLLAMA_MODEL=mistral      # 7B, balanced
# Not recommended:
OLLAMA_MODEL=llama2       # Slower, overkill for your use case
```

### Batch Processing

Generate multiple ideas/images at once instead of one-by-one.

---

## 📈 Scaling Up

### After testing, here's how to automate:

1. **Start all services on boot** (Windows Scheduled Task)
2. **Use n8n workflow** to run on schedule (daily/weekly)
3. **Add logging** to track successful videos
4. **Archive outputs** to external storage

### Scale to multiple videos/day:

- Add more VRAM if possible (10GB+ = 2 images in parallel)
- Use smaller models (5B instead of 7B)
- Cut image generation time (reduce steps)

---

## 🎬 Full Pipeline Test

Once everything works individually:

```powershell
# This simulates the full n8n workflow
$idea = node scripts/idea-generator.js | ConvertFrom-Json
$prompts = node scripts/prompt-generator.js $idea[0] | ConvertFrom-Json
node scripts/image-generator.js ($prompts.prompts | ConvertTo-Json)
node scripts/audio-generator.js "This is a test narration"
node scripts/video-assembler.js spec.json
```

---

## 📊 Cost Comparison

| Method | Monthly Cost | Video Quality | Speed | Setup Time |
|--------|-------------|--|--|--|
| All Paid APIs | $50-200 | High | Fast (1-5 min/video) | 30 min |
| **Free Pipeline** | **$0** | **Medium-High** | **Slow (10-30 min/video)** | **1-2 hours** |
| Mixed (Free LLM + Paid Images) | $20-50 | High | Medium | 1 hour |

**For 52 videos/year (1/week):**
- **Paid APIs:** $600-2,400/year
- **Free Pipeline:** $0 forever ✅

---

## 💬 Need Help?

1. **Ollama issues:** https://github.com/ollama/ollama
2. **Stable Diffusion:** https://github.com/AUTOMATIC1111/stable-diffusion-webui
3. **Piper TTS:** https://github.com/rhasspy/piper
4. **This project issues:** Check logs and tool check output

---

## 🎉 Next Steps

1. ✅ Run `.\setup\setup-windows.ps1`
2. ✅ Install Ollama, Stable Diffusion, Piper
3. ✅ Run `node setup/check-tools.js`
4. ✅ Test all components
5. ✅ Integrate with n8n workflow
6. ✅ Generate your first video!

**You're ready to create unlimited videos without spending a single dollar!** 🚀
