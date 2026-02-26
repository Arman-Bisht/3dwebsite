// Image Compression Script
// This script will help you compress your PNG images to WebP format
// 
// INSTRUCTIONS:
// 1. Install sharp: npm install sharp
// 2. Run: node compress-images.js
// 3. Compressed images will be in public/frames-optimized/

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = './public';
const outputDir = './public/frames-optimized';

// Create output directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function compressImages() {
  console.log('🎨 Starting image compression...\n');
  
  let totalOriginalSize = 0;
  let totalCompressedSize = 0;
  let processedCount = 0;

  // Get all PNG files
  const files = fs.readdirSync(inputDir)
    .filter(file => file.startsWith('keyboard-assembly_') && file.endsWith('.png'))
    .sort();

  console.log(`Found ${files.length} images to compress\n`);

  for (const file of files) {
    const inputPath = path.join(inputDir, file);
    const outputFile = file.replace('.png', '.webp');
    const outputPath = path.join(outputDir, outputFile);

    try {
      // Get original size
      const originalStats = fs.statSync(inputPath);
      totalOriginalSize += originalStats.size;

      // Compress to WebP
      await sharp(inputPath)
        .webp({ 
          quality: 85,  // Good balance between quality and size
          effort: 6     // Compression effort (0-6, higher = smaller but slower)
        })
        .toFile(outputPath);

      // Get compressed size
      const compressedStats = fs.statSync(outputPath);
      totalCompressedSize += compressedStats.size;

      const reduction = ((1 - compressedStats.size / originalStats.size) * 100).toFixed(1);
      
      processedCount++;
      console.log(`✓ ${file} → ${outputFile} (${reduction}% smaller)`);

    } catch (error) {
      console.error(`✗ Error processing ${file}:`, error.message);
    }
  }

  const totalReduction = ((1 - totalCompressedSize / totalOriginalSize) * 100).toFixed(1);
  
  console.log('\n📊 Compression Summary:');
  console.log(`   Processed: ${processedCount} images`);
  console.log(`   Original size: ${(totalOriginalSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`   Compressed size: ${(totalCompressedSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`   Total reduction: ${totalReduction}%`);
  console.log(`   Saved: ${((totalOriginalSize - totalCompressedSize) / 1024 / 1024).toFixed(2)} MB`);
  console.log('\n✅ Done! Compressed images are in public/frames-optimized/');
  console.log('\n📝 Next steps:');
  console.log('   1. Move compressed images: move public\\frames-optimized\\*.webp public\\');
  console.log('   2. Delete old PNGs: del public\\keyboard-assembly_*.png');
  console.log('   3. Update component to use .webp extension');
}

compressImages().catch(console.error);
