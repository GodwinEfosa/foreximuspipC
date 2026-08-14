const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'Truck frames');
const destDir = path.join(__dirname, '..', 'assets', 'frames');

console.log('Source directory:', srcDir);
console.log('Dest directory:', destDir);

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

// Delete existing files in assets/frames (except .gitkeep)
const existingFiles = fs.readdirSync(destDir);
for (const file of existingFiles) {
  if (file !== '.gitkeep') {
    fs.unlinkSync(path.join(destDir, file));
  }
}

// Read source files
const srcFiles = fs.readdirSync(srcDir)
  .filter(file => file.toLowerCase().endsWith('.jpg'))
  .sort((a, b) => {
    const matchA = a.match(/ezgif-frame-(\d+)\.jpg/i);
    const matchB = b.match(/ezgif-frame-(\d+)\.jpg/i);
    if (!matchA || !matchB) return 0;
    const numA = parseInt(matchA[1]);
    const numB = parseInt(matchB[1]);
    return numA - numB;
  });

console.log(`Found ${srcFiles.length} source files`);

// Copy and rename
srcFiles.forEach((file, index) => {
  const srcPath = path.join(srcDir, file);
  const newNum = String(index + 1).padStart(4, '0');
  const destFileName = `frame_${newNum}.jpg`;
  const destPath = path.join(destDir, destFileName);
  fs.copyFileSync(srcPath, destPath);
  console.log(`${index + 1}/${srcFiles.length}: Copied ${file} -> ${destFileName}`);
});

console.log(`\nDone! Copied ${srcFiles.length} frames.`);
