/**
 * Automated setup for Windows
 * Installs all required npm dependencies and downloads tools
 */

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const steps = [
  {
    name: 'Install Node dependencies',
    command: 'npm install',
    important: true,
  },
  {
    name: 'Check Python',
    command: 'python --version',
    important: true,
    help: 'Python 3.10+ required for Piper TTS. Install from: https://www.python.org/downloads/',
  },
];

async function runSetup() {
  console.log('\n' + '='.repeat(60));
  console.log('FREE PIPELINE SETUP');
  console.log('='.repeat(60) + '\n');

  let failures = [];

  for (const step of steps) {
    try {
      console.log(`⏳ ${step.name}...`);
      const result = execSync(step.command, { 
        stdio: 'pipe', 
        encoding: 'utf8',
        shell: true 
      });
      console.log(`✅ ${step.name}`);
      if (result.trim()) {
        console.log(`   ${result.trim()}\n`);
      }
    } catch (error) {
      console.log(`❌ ${step.name}`);
      if (step.help) {
        console.log(`   ${step.help}\n`);
      }
      if (step.important) {
        failures.push(step.name);
      }
    }
  }

  console.log('='.repeat(60));
  if (failures.length === 0) {
    console.log('✅ Setup complete! Next steps:');
    console.log('   1. node setup/check-tools.js  (verify all tools)');
    console.log('   2. Start Ollama server');
    console.log('   3. Start Stable Diffusion');
    console.log('   4. Read FREE_PIPELINE_GUIDE.md for integration');
  } else {
    console.log('❌ Setup incomplete. Fix the above issues and try again.');
  }
  console.log('='.repeat(60) + '\n');

  process.exit(failures.length > 0 ? 1 : 0);
}

runSetup();
