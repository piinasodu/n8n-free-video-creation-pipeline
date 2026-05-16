/**
 * Generates image and video prompts using Ollama (free, local LLM)
 * Takes a video idea and creates detailed image generation prompts
 * Requires: Ollama running on localhost:11434
 */

import axios from 'axios';

const OLLAMA_ENDPOINT = process.env.OLLAMA_ENDPOINT || 'http://localhost:11434';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'mistral';

async function generatePrompts(idea) {
  if (!idea) {
    console.error('[ERROR] No idea provided. Usage: node prompt-generator.js "Your video idea"');
    process.exit(1);
  }

  const userPrompt = `You are an expert prompt engineer specializing in Stable Diffusion and image generation AI.

For this video concept: "${idea}"

Generate exactly 5 detailed image prompts that would work well with Stable Diffusion. 
Each prompt should:
- Be 15-30 words
- Be descriptive and specific
- Include visual style (e.g., "cinematic", "3D render", "photorealistic")
- Be suitable for a sequence of frames in a short film

Format: Return ONLY 5 prompts, one per line. No numbering, no explanations.`;

  try {
    console.error(`[INFO] Generating prompts for: "${idea.substring(0, 50)}..."`);
    
    const response = await axios.post(`${OLLAMA_ENDPOINT}/api/generate`, {
      model: OLLAMA_MODEL,
      prompt: userPrompt,
      stream: false,
      temperature: 0.8, // Slightly higher for creativity
      top_k: 10,
      top_p: 0.9,
    }, {
      timeout: 120000
    });

    const fullText = response.data.response;
    
    // Split into lines and clean
    const prompts = fullText
      .split('\n')
      .map(line => line.trim())
      .map(line => line.replace(/^[\d\.\)\-\*\s]+/, '')) // Remove numbering
      .filter(line => line.length > 10) // Filter out empty/short lines
      .slice(0, 5);

    if (prompts.length === 0) {
      throw new Error('No valid prompts extracted');
    }

    const output = {
      idea: idea,
      prompts: prompts,
      count: prompts.length
    };

    console.error(`[SUCCESS] Generated ${prompts.length} image prompts`);
    console.log(JSON.stringify(output, null, 2));
    process.exit(0);

  } catch (error) {
    console.error('[ERROR] Failed to generate prompts:');
    console.error(`  - Message: ${error.message}`);
    console.error(`  - Endpoint: ${OLLAMA_ENDPOINT}`);
    process.exit(1);
  }
}

// Handle both import and direct execution
const idea = process.argv[2];
generatePrompts(idea);

export { generatePrompts };
