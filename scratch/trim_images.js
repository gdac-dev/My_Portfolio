const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const images = [
  path.join(__dirname, '../public/images/logo.png'),
  path.join(__dirname, '../public/images/Icons/fav_GDAC.png')
];

async function trimImages() {
  for (const imgPath of images) {
    if (!fs.existsSync(imgPath)) {
      console.warn(`File not found: ${imgPath}`);
      continue;
    }
    console.log(`Trimming margins of: ${imgPath}`);
    
    // Trim transparent margins
    const buffer = await sharp(imgPath).trim().toBuffer();
    
    // Write cropped buffer back
    const tempPath = imgPath + '.trimmed.png';
    await sharp(buffer).toFile(tempPath);
    
    // Replace original
    if (fs.existsSync(imgPath)) {
      fs.unlinkSync(imgPath);
    }
    fs.renameSync(tempPath, imgPath);
    console.log(`Successfully cropped and replaced: ${imgPath}`);
  }
}

trimImages().catch(err => {
  console.error('Trimming error:', err);
});
