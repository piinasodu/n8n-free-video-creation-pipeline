/**
 * Setup script to check if all required tools are installed/running
 */

import axios from 'axios';
import { execSync } from 'child_process';

const tools = [
  {
    name: 'Ollama (LLM)',
    endpoint: 'http://localhost:11434/api/tags',
    command: 'ollama --version',
    help: '📥 Download: https://ollama.ai\n   ▶️  Run: ollama serve\n   ⬇️  Pull model: ollama pull mistral',
  },
  {
    name: 'Stable Diffusion WebUI (Automatic1111)',
    endpoint: 'http://localhost:7860/sdapi/v1/sd-models',
    command: null,
    help: '📥 Download: https://github.com/AUTOMATIC1111/stable-diffusion-webui\n   ▶️  Run: .\\webui-user.bat',
  },
  {
    name: 'Piper TTS',
    endpoint: null,
    command: 'piper --version',
    help: '📦 Install: pip install piper-tts\n   ⬇️  Download voice: piper --download-dir ./models',
  },
  {
    name: 'FFmpeg',
    endpoint: null,
    command: 'ffmpeg -version',
    help: '📥 Download: https://ffmpeg.org/download.html\n   💻 Windows: choco install ffmpeg (or manual)',
  },
];

async function checkTools() {
  console.log('\n' + '='.repeat(60));
  console.log('FREE PIPELINE - TOOL CHECK');
  console.log('='.repeat(60) + '\n');

  let allGood = true;

  for (const tool of tools) {
    try {
      let status = '❌ NOT FOUND';

      // Check API endpoint
      if (tool.endpoint) {
        try {
          const response = await axios.get(tool.endpoint, { timeout: 5000 });
          status = '✅ RUNNING';
        } catch (e) {
          status = '⚠️  NOT RESPONDING';
          allGood = false;
        }
      }

      // Check command
      if (tool.command) {
        try {
          execSync(tool.command, { stdio: 'pipe', encoding: 'utf8' });
          status = '✅ INSTALLED';
        } catch (e) {
          if (status !== '✅ RUNNING') {
            status = '❌ NOT INSTALLED';
            allGood = false;
          }
        }
      }

      console.log(`${status}  ${tool.name}`);
      if (status !== '✅ RUNNING' && status !== '✅ INSTALLED') {
        console.log(`   ${tool.help}\n`);
      }

    } catch (error) {
      console.log(`❌ ${tool.name} - Error: ${error.message}`);
      allGood = false;
    }
  }

  console.log('\n' + '='.repeat(60));
  if (allGood) {
    console.log('✅ ALL TOOLS READY! You can start generating videos.');
  } else {
    console.log('⚠️  Some tools are missing or not running.');
    console.log('   See instructions above to set them up.');
  }
  console.log('='.repeat(60) + '\n');

  process.exit(allGood ? 0 : 1);
}

checkTools();
