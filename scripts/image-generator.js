/**
 * Generates images using Stable Diffusion (local, free)
 * Supports both Automatic1111 WebUI and ComfyUI
 * 
 * Setup options:
 * 1. Automatic1111: https://github.com/AUTOMATIC1111/stable-diffusion-webui
 *    Default API: http://localhost:7860
 * 
 * 2. ComfyUI: https://github.com/comfyanonymous/ComfyUI
 *    Default API: http://localhost:8188
 */

import axios from 'axios';
import fs from 'fs';
import path from 'path';

// Configuration
const SD_ENDPOINT = process.env.SD_ENDPOINT || 'http://localhost:7860'; // Automatic1111
const SD_TYPE = process.env.SD_TYPE || 'automatic1111'; // or 'comfyui'
const OUTPUT_DIR = process.env.OUTPUT_DIR || './frames';

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function generateImages(prompts) {
  if (!Array.isArray(prompts)) {
    prompts = [prompts];
  }

  const images = [];

  for (let i = 0; i < prompts.length; i++) {
    const prompt = prompts[i];
    try {
      console.error(`[${i + 1}/${prompts.length}] Generating: "${prompt.substring(0, 50)}..."`);

      if (SD_TYPE === 'automatic1111') {
        const image = await generateWithAutomatic1111(prompt, i);
        images.push(image);
      } else if (SD_TYPE === 'comfyui') {
        const image = await generateWithComfyUI(prompt, i);
        images.push(image);
      }

    } catch (error) {
      console.error(`  [ERROR] Failed: ${error.message}`);
      // Continue with next prompt instead of failing completely
    }
  }

  if (images.length === 0) {
    console.error('[ERROR] No images generated successfully');
    process.exit(1);
  }

  const output = {
    images: images,
    count: images.length,
    outputDir: path.resolve(OUTPUT_DIR)
  };

  console.error(`[SUCCESS] Generated ${images.length} images to: ${OUTPUT_DIR}`);
  console.log(JSON.stringify(output, null, 2));
  process.exit(0);
}

async function generateWithAutomatic1111(prompt, index) {
  try {
    console.error(`  [Automatic1111] Calling API at ${SD_ENDPOINT}`);

    const response = await axios.post(`${SD_ENDPOINT}/api/txt2img`, {
      prompt: prompt,
      negative_prompt: 'blurry, low quality, distorted',
      steps: 20, // Lower for faster generation (1-50)
      width: 512,
      height: 512,
      cfg_scale: 7,
      sampler_name: 'DPM++ 2M Karras', // Fast sampler
      seed: -1,
    }, {
      timeout: 180000, // 3 minutes - generation takes time
    });

    if (!response.data.images || response.data.images.length === 0) {
      throw new Error('No image data in response');
    }

    const base64Image = response.data.images[0];
    const fileName = `frame_${String(index + 1).padStart(3, '0')}.png`;
    const filePath = path.join(OUTPUT_DIR, fileName);

    // Decode base64 and save
    const imageBuffer = Buffer.from(base64Image, 'base64');
    fs.writeFileSync(filePath, imageBuffer);

    console.error(`  [✓] Saved: ${fileName}`);

    return {
      fileName: fileName,
      filePath: filePath,
      prompt: prompt,
      index: index,
      size: imageBuffer.length,
      generated_at: new Date().toISOString()
    };

  } catch (error) {
    throw new Error(`Automatic1111 generation failed: ${error.message}`);
  }
}

async function generateWithComfyUI(prompt, index) {
  try {
    console.error(`  [ComfyUI] Calling API at ${SD_ENDPOINT}`);

    // ComfyUI requires a more complex workflow JSON
    const workflow = {
      '1': {
        inputs: {
          ckpt_name: 'sd_xl_base_1.0.safetensors' // or any model you have
        },
        class_type: 'CheckpointLoaderSimple'
      },
      '2': {
        inputs: {
          text: prompt
        },
        class_type: 'CLIPTextEncode'
      },
      '3': {
        inputs: {
          text: 'blurry, low quality, distorted'
        },
        class_type: 'CLIPTextEncode'
      },
      '5': {
        inputs: {
          width: 512,
          height: 512,
          batch_size: 1
        },
        class_type: 'CheckpointLoaderSimple'
      },
      '6': {
        inputs: {
          seed: Math.floor(Math.random() * 1000000),
          steps: 20,
          cfg: 7,
          sampler_name: 'dpmpp_2m_karras',
          scheduler: 'karras'
        },
        class_type: 'KSampler'
      },
      '8': {
        inputs: {
          filename_prefix: `frame_${String(index + 1).padStart(3, '0')}`
        },
        class_type: 'SaveImage'
      }
    };

    const response = await axios.post(`${SD_ENDPOINT}/prompt`, workflow, {
      timeout: 180000,
    });

    if (!response.data.prompt_id) {
      throw new Error('ComfyUI did not return prompt_id');
    }

    const fileName = `frame_${String(index + 1).padStart(3, '0')}.png`;
    const filePath = path.join(OUTPUT_DIR, fileName);

    console.error(`  [✓] Queued: ${fileName} (ComfyUI job)`);

    return {
      fileName: fileName,
      filePath: filePath,
      prompt: prompt,
      index: index,
      comfyui_job_id: response.data.prompt_id,
      status: 'queued',
      generated_at: new Date().toISOString()
    };

  } catch (error) {
    throw new Error(`ComfyUI generation failed: ${error.message}`);
  }
}

// Handle input
const input = process.argv[2];
if (!input) {
  console.error('[ERROR] No prompts provided');
  console.error('Usage: node image-generator.js \'["prompt1", "prompt2"]\' or node image-generator.js "single prompt"');
  process.exit(1);
}

try {
  let prompts;
  if (input.startsWith('[')) {
    prompts = JSON.parse(input);
  } else {
    prompts = [input];
  }
  generateImages(prompts);
} catch (error) {
  console.error('[ERROR] Failed to parse input:', error.message);
  process.exit(1);
}

export { generateImages };
