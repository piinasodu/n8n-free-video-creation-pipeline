/**
 * Generates video ideas using Ollama (free, local LLM)
 * Requires: Ollama running on localhost:11434
 * Model: mistral (fast) or llama2 (slower, more accurate)
 */

import axios from 'axios';

const OLLAMA_ENDPOINT = process.env.OLLAMA_ENDPOINT || 'http://localhost:11434';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'mistral';

async function generateIdeas() {
  const systemPrompt = `You are a creative writer specializing in short, 3D-style YouTube films in the spirit of Zack D. Films. 
Your videos are mysterious, cinematic, and visually stunning with deep storytelling. 
Each concept should be unique, engaging, and suitable for visual effects and animation.`;

  const userPrompt = `Generate exactly 10 unique video concepts for a 3D-style short film. 
Each concept should be:
- One sentence only
- Mysterious and intriguing
- Visually cinematic
- Suitable for 3D animation/effects

Return ONLY the 10 concepts as a numbered list, one per line. No other text.`;

  try {
    console.error(`[INFO] Connecting to Ollama at ${OLLAMA_ENDPOINT} using model: ${OLLAMA_MODEL}`);
    
    const response = await axios.post(`${OLLAMA_ENDPOINT}/api/generate`, {
      model: OLLAMA_MODEL,
      prompt: `${systemPrompt}\n\n${userPrompt}`,
      stream: false,
      temperature: 0.7,
      top_k: 10,
      top_p: 0.9,
    }, {
      timeout: 120000 // 2 minute timeout for LLM
    });

    const fullText = response.data.response;
    
    // Parse the numbered list
    const ideas = fullText
      .split('\n')
      .map(line => line.trim())
      .filter(line => {
        // Remove lines that are empty or just numbers/bullets
        return line.length > 5 && /^[\d\.\)\-\*]?\s*/.test(line);
      })
      .map(line => {
        // Remove leading numbers, dots, parentheses, etc.
        return line.replace(/^[\d\.\)\-\*\s]+/, '').trim();
      })
      .filter(line => line.length > 0)
      .slice(0, 10);

    if (ideas.length === 0) {
      throw new Error('No valid ideas extracted from Ollama response');
    }

    console.error(`[SUCCESS] Generated ${ideas.length} video ideas`);
    console.log(JSON.stringify(ideas, null, 2));
    process.exit(0);

  } catch (error) {
    console.error('[ERROR] Failed to generate ideas:');
    console.error(`  - Model: ${OLLAMA_MODEL}`);
    console.error(`  - Endpoint: ${OLLAMA_ENDPOINT}`);
    console.error(`  - Message: ${error.message}`);
    console.error('\n[HELP] Make sure Ollama is running:');
    console.error('  1. Download: https://ollama.ai');
    console.error('  2. Run: ollama serve');
    console.error('  3. In another terminal: ollama pull mistral');
    process.exit(1);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  generateIdeas();
}

export { generateIdeas };
