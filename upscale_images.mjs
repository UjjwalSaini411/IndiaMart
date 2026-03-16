import fs from 'fs/promises';
import path from 'path';
import Replicate from 'replicate';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

dotenv.config();

// Ensure you have REPLICATE_API_TOKEN set in your environment or .env file
const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputDir = path.join(__dirname, 'public', 'images', 'indiaRenders');
const outputDir = path.join(__dirname, 'public', 'images', 'indiaRenders_4k');

async function upscaleImages() {
  try {
    if (!process.env.REPLICATE_API_TOKEN) {
      console.error("ERROR: REPLICATE_API_TOKEN is missing. Please set it in your .env file.");
      console.log("Get your API token from: https://replicate.com/account/api-tokens");
      process.exit(1);
    }
    
    // Create output directory if it doesn't exist
    await fs.mkdir(outputDir, { recursive: true });

    const files = await fs.readdir(inputDir);
    const imageFiles = files.filter(f => f.endsWith('.jpg') || f.endsWith('.png') || f.endsWith('.jpeg')).sort();

    console.log(`Found ${imageFiles.length} images to process. Starting 4K upscale...`);

    for (let i = 0; i < imageFiles.length; i++) {
        const file = imageFiles[i];
        const inputPath = path.join(inputDir, file);
        const outputPath = path.join(outputDir, file);

        // Check if already processed to resume safely if interrupted
        try {
            await fs.access(outputPath);
            console.log(`[${i+1}/${imageFiles.length}] Skipping ${file} (Already exists)`);
            continue;
        } catch (e) {
            // File doesn't exist, proceed
        }

        console.log(`[${i+1}/${imageFiles.length}] Upscaling ${file}...`);

        try {
            // Read file and convert to base64 Data URI for Replicate
            const data = await fs.readFile(inputPath);
            const extension = path.extname(file).toLowerCase();
            const mimeType = extension === '.png' ? 'image/png' : 'image/jpeg';
            const base64Image = `data:${mimeType};base64,${data.toString('base64')}`;

            // Run the NightmareAI/Real-ESRGAN model specifically tuned for high quality, realistic upscaling
            const output = await replicate.run(
                "nightmareai/real-esrgan:42fed1c4974146d4d2414e2be2c5277c7fcf05fcc3a73abf41610695738c1d7b",
                {
                    input: {
                        image: base64Image,
                        scale: 4,               // Upscaling factor multiplier
                        face_enhance: false     // Set to true if images have prominent human faces
                    }
                }
            );

            // Replicate returns a URL pointing to the upscaled image
            const response = await fetch(output);
            if (!response.ok) throw new Error(`Failed to download upscaled image: ${response.statusText}`);
            
            const arrayBuffer = await response.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);
            
            // Save the newly upscaled version
            await fs.writeFile(outputPath, buffer);
            console.log(`[${i+1}/${imageFiles.length}] Successfully saved 4K ${file}`);

        } catch (err) {
            console.error(`[${i+1}/${imageFiles.length}] Failed to upscale ${file}:`, err.message);
        }
    }
    
    console.log("Upscaling process completed!");
    console.log(`Enhanced 4K images are saved in: ${outputDir}`);
    console.log("You can now rename this folder to 'indiaRenders' to replace the old ones.");

  } catch (error) {
    console.error("Fatal error during upscaling:", error);
  }
}

upscaleImages();
