/**
 * Generates audio/narration using Piper TTS (free, local, offline)
 * Piper is a fast, multilingual TTS engine by Rhasspy
 * 
 * Setup:
 * 1. pip install piper-tts
 * 2. Download a voice model (auto-downloaded on first use)
 * 
 * Voice models: https://github.com/rhasspy/piper/releases/tag/2024.01.30
 * Examples: en_US-lessac-medium, en_GB-alan-medium, en_US-hyphae-medium
 */

import { execSync, spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const PIPER_CMD = process.env.PIPER_CMD || 'piper';
const VOICE_MODEL = process.env.VOICE_MODEL || 'en_US-lessac-medium';
const OUTPUT_DIR = process.env.OUTPUT_DIR || './audio';

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function generateAudio(text, voiceId = null) {
  if (!text || text.trim().length === 0) {
    console.error('[ERROR] No text provided for TTS');
    process.exit(1);
  }

  const voiceModel = voiceId || VOICE_MODEL;
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const outputPath = path.join(OUTPUT_DIR, `narration_${timestamp}.wav`);

  try {
    console.error(`[INFO] Generating audio with Piper TTS...`);
    console.error(`  - Voice: ${voiceModel}`);
    console.error(`  - Text length: ${text.length} characters`);
    console.error(`  - Output: ${outputPath}`);

    // Use piper command-line interface
    // piper reads from stdin and writes to specified file
    const piper = spawn(PIPER_CMD, [
      '--model', voiceModel,
      '--output', outputPath,
    ], {
      stdio: ['pipe', 'inherit', 'inherit'],
      shell: true,
    });

    // Send text to piper via stdin
    piper.stdin.write(text);
    piper.stdin.end();

    // Wait for completion
    await new Promise((resolve, reject) => {
      piper.on('close', (code) => {
        if (code === 0) {
          resolve();
        } else {
          reject(new Error(`Piper exited with code ${code}`));
        }
      });
      piper.on('error', reject);
    });

    // Verify file was created
    if (!fs.existsSync(outputPath)) {
      throw new Error('Output file was not created');
    }

    const stats = fs.statSync(outputPath);
    
    // Estimate duration (rough calculation: 44100 Hz, 16-bit)
    // WAV format: data_size / (sample_rate * bytes_per_sample)
    const estimatedDuration = Math.round((stats.size / (44100 * 2)) * 10) / 10;

    const output = {
      audioPath: path.resolve(outputPath),
      fileName: path.basename(outputPath),
      duration: estimatedDuration,
      format: 'wav',
      sampleRate: 44100,
      bitDepth: 16,
      voice: voiceModel,
      textLength: text.length,
      fileSize: stats.size,
      generated_at: new Date().toISOString()
    };

    console.error(`[SUCCESS] Audio generated: ${estimatedDuration}s`);
    console.log(JSON.stringify(output, null, 2));
    process.exit(0);

  } catch (error) {
    console.error('[ERROR] Failed to generate audio:');
    console.error(`  - Message: ${error.message}`);
    console.error('\n[HELP] Make sure Piper is installed:');
    console.error('  1. Install: pip install piper-tts');
    console.error('  2. Download voice (auto on first use), or manually:');
    console.error('     piper --download-dir ./models');
    console.error('  3. Test: echo "Hello world" | piper --model en_US-lessac-medium');
    console.error('\n[INFO] Available voices: https://github.com/rhasspy/piper#voices');
    process.exit(1);
  }
}

// Handle input
const textInput = process.argv[2];
const voiceInput = process.argv[3];

if (!textInput) {
  console.error('[ERROR] No text provided');
  console.error('Usage: node audio-generator.js "Your narration text" [voice_id]');
  process.exit(1);
}

generateAudio(textInput, voiceInput);

export { generateAudio };
