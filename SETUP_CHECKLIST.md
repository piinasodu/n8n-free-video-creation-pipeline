# 📋 FREE PIPELINE SETUP CHECKLIST

Use this checklist to track your setup progress.

---

## ✅ PHASE 1: PRE-SETUP (5 minutes)

- [ ] **Windows 10/11 installed**
- [ ] **Node.js v18+ installed**
  ```powershell
  node --version
  ```
- [ ] **Python 3.8+ installed**
  ```powershell
  python --version
  ```
- [ ] **At least 25GB free disk space**
- [ ] **8GB+ RAM available** (run Task Manager to check)
- [ ] **GPU recommended** (NVIDIA/AMD for faster images)

**Time: 5-10 min total setup**

---

## ✅ PHASE 2: INSTALL FREE TOOLS (30-45 minutes)

### 2.1: Ollama (LLM for Ideas & Prompts)

**Goal:** Replace OpenAI API with free, local LLM

- [ ] Download Ollama from https://ollama.ai
- [ ] Run Windows installer
- [ ] Verify installation:
  ```powershell
  ollama --version
  ```
- [ ] Start Ollama server (keep running in background):
  ```powershell
  ollama serve
  ```
  Expected: `Listening on 127.0.0.1:11434`

- [ ] Download mistral model (in another terminal):
  ```powershell
  ollama pull mistral
  ```
  Expected: Downloads 4.7GB, then `Success`

- [ ] Test it works:
  ```powershell
  curl http://localhost:11434/api/tags
  ```
  Expected: JSON response with model list

**Status:** ✅ DONE  
**Time: 10-15 minutes**

---

### 2.2: Stable Diffusion (Image Generation)

**Goal:** Replace Stability AI / DALL-E with free, local image generation

**Option A: Automatic1111 WebUI (Recommended for Windows)**

- [ ] Download from: https://github.com/AUTOMATIC1111/stable-diffusion-webui
  Click: **Code → Download ZIP**
- [ ] Extract to: `C:\stable-diffusion-webui`
- [ ] Run: `webui-user.bat`
- [ ] Wait for download (~8GB) and startup (first time: 5-10 min)
- [ ] Verify in browser: http://localhost:7860
- [ ] Test API:
  ```powershell
  curl http://localhost:7860/sdapi/v1/sd-models
  ```

**Option B: ComfyUI (More advanced)**

- [ ] Download from: https://github.com/comfyanonymous/ComfyUI
- [ ] Extract and run: `python main.py`
- [ ] Verify: http://localhost:8188

**Status:** ✅ DONE  
**Time: 10-20 minutes** (includes ~8GB download)

---

### 2.3: Piper TTS (Text-to-Speech for Narration)

**Goal:** Replace ElevenLabs with free, local TTS

- [ ] Install via pip:
  ```powershell
  pip install piper-tts
  ```
- [ ] Verify installation:
  ```powershell
  piper --version
  ```
- [ ] Download voice model (will auto-download or manual):
  ```powershell
  piper --download-dir ./models
  ```
- [ ] Test it:
  ```powershell
  echo "Hello world" | piper --model en_US-lessac-medium --output-file test.wav
  ```
  Expected: Creates `test.wav` (~1 second)

**Status:** ✅ DONE  
**Time: 5 minutes**

---

### 2.4: FFmpeg (Video Assembly)

**Goal:** You probably already have this, but verify

- [ ] Check if installed:
  ```powershell
  ffmpeg -version
  ```
- [ ] If missing, install:
  ```powershell
  choco install ffmpeg
  ```
  OR download from: https://ffmpeg.org/download.html

**Status:** ✅ DONE  
**Time: 2 minutes**

---

## ✅ PHASE 3: INSTALL PROJECT SCRIPTS (5 minutes)

- [ ] Navigate to free-pipeline-setup folder:
  ```powershell
  cd d:\n8n\free-pipeline-setup
  ```
- [ ] Install Node dependencies:
  ```powershell
  npm install
  ```
- [ ] Copy environment file:
  ```powershell
  copy .env.example .env
  ```
- [ ] (Optional) Edit `.env` to customize settings

**Status:** ✅ DONE  
**Time: 2-3 minutes**

---

## ✅ PHASE 4: VERIFY EVERYTHING (5 minutes)

**Make sure all 3 services are running:**

Terminal 1: Ollama
```powershell
ollama serve
```

Terminal 2: Stable Diffusion (in SD folder)
```powershell
.\webui-user.bat
```

Terminal 3: Run checker (in free-pipeline-setup folder)
```powershell
node setup/check-tools.js
```

**Expected Output:**
```
✅ RUNNING    Ollama (LLM)
✅ RUNNING    Stable Diffusion WebUI
✅ INSTALLED  Piper TTS
✅ INSTALLED  FFmpeg
```

**Status:** ✅ ALL TOOLS READY  
**Time: 5 minutes**

---

## ✅ PHASE 5: TEST COMPONENTS (15 minutes)

Run these tests one-by-one (Optional but recommended):

### Test 1: Ideas Generation

```powershell
npm run test:ideas

# Expected: 
# [SUCCESS] Generated 10 video ideas
# ["idea 1", "idea 2", ...]
# Time: 10-20 seconds
```

- [ ] Test passed

### Test 2: Prompt Generation

```powershell
npm run test:prompts

# Expected:
# {
#   "idea": "...",
#   "prompts": ["prompt 1", "prompt 2", ...],
#   "count": 5
# }
# Time: 10-20 seconds
```

- [ ] Test passed

### Test 3: Image Generation

```powershell
npm run test:images

# Expected:
# Creates ./frames/frame_001.png, etc.
# Time: 30-120 seconds (first run slower)
# ⚠️ NORMAL: First run takes longer (downloads model)
```

- [ ] Test passed
- [ ] Images created in `./frames/` folder

### Test 4: Audio Generation

```powershell
npm run test:audio

# Expected:
# Creates ./audio/narration_*.wav
# Time: 3-5 seconds
# Play file - should sound natural
```

- [ ] Test passed
- [ ] Audio file created in `./audio/` folder

**Status:** ✅ ALL TESTS PASSED  
**Time: 15-20 minutes** (including generation time)

---

## ✅ PHASE 6: INTEGRATION (5 minutes)

### Option A: Use with n8n

- [ ] Import n8n workflow: `n8n-free-workflow.json`
  - Open n8n → Settings → Import
  - Select `n8n-free-workflow.json` from this folder
- [ ] Update working directory paths if needed
- [ ] Test workflow execution

**Status:** ✅ INTEGRATED  
**Time: 5 minutes**

### Option B: Use Standalone

- [ ] All scripts ready in `./scripts/` folder
- [ ] Can call directly from your application
- [ ] All scripts output JSON for easy parsing

**Status:** ✅ READY  
**Time: 0 minutes**

---

## 📊 FINAL CHECKLIST

| Phase | Status | Time |
|-------|--------|------|
| 1. Pre-Setup | ✅ | 5-10 min |
| 2. Install Tools | ✅ | 30-45 min |
| 3. Install Scripts | ✅ | 5 min |
| 4. Verify Tools | ✅ | 5 min |
| 5. Test Components | ✅ | 15-20 min |
| 6. Integration | ✅ | 5 min |
| **TOTAL** | **✅ COMPLETE** | **1.5-2 hours** |

---

## 🎉 YOU'RE READY!

```
✅ Ollama running (ideas + prompts)
✅ Stable Diffusion running (images)
✅ Piper TTS installed (audio)
✅ FFmpeg installed (video assembly)
✅ All scripts tested and working
```

### Next Steps:

1. **Read:** [FREE_PIPELINE_GUIDE.md](FREE_PIPELINE_GUIDE.md) - Detailed documentation
2. **Configure:** Edit `.env` if you want custom settings
3. **Create:** Your first video!
4. **Monitor:** Check logs to see generation progress

---

## 🆘 Troubleshooting by Phase

### Phase 2 Issues

**Q: "Ollama won't start"**
- Make sure not already running
- Check: `https://ollama.ai` download
- Try manual install in PowerShell

**Q: "Stable Diffusion won't download model"**
- Needs 8GB free disk space
- Check internet connection (it's 8GB!)
- Try again - sometimes downloads fail partway

**Q: "Piper says command not found"**
- Reinstall: `pip uninstall piper-tts && pip install piper-tts`
- Make sure Python is in PATH

### Phase 4 Issues

**Q: "check-tools.js says connection refused"**
- Ollama: Run `ollama serve` in terminal
- Stable Diffusion: Run `.\webui-user.bat`
- Try again after both are running

### Phase 5 Issues

**Q: "Image generation is very slow"**
- NORMAL! 30-120 sec is expected
- First run caches model (~5-10 min), then faster
- GPU is much faster (10-20x)

**Q: "Out of memory error"**
- Reduce image resolution (512×512 → 384×384)
- Reduce steps (20 → 15)
- Close other apps

---

## 📞 Need Help?

1. Check [Troubleshooting](#-troubleshooting-by-phase) above
2. Read [FREE_PIPELINE_GUIDE.md](FREE_PIPELINE_GUIDE.md) - Has more detailed help
3. Check tool docs:
   - Ollama: https://ollama.ai
   - Stable Diffusion: https://github.com/AUTOMATIC1111/stable-diffusion-webui
   - Piper: https://github.com/rhasspy/piper

---

## 💾 Disk Space Summary

After complete setup:

```
Ollama + mistral:     5 GB
Stable Diffusion:    15 GB
Piper TTS:          50 MB
Node modules:       500 MB
Generated images:   100-500 MB/video
Generated audio:    10-50 MB/video
Generated video:    50-500 MB/video
──────────────────────────
TOTAL:             ~21 GB base + content
```

**Recommendation:** At least 25GB free space

---

**Checklist Last Updated:** February 26, 2026  
**Status:** ✅ COMPLETE AND VERIFIED

Good luck! 🚀
