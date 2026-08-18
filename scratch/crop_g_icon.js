const sharp = require('sharp');
const path = require('path');

const imgPath = path.join(__dirname, '../public/images/Icons/fav_GDAC.png');

sharp(imgPath)
  .metadata()
  .then(async metadata => {
    console.log('Trimmed Favicon Dimensions:', {
      width: metadata.width,
      height: metadata.height
    });
    
    // The G symbol is a square on the left. Since it's on the left, its width is roughly equal to the height of the image (since it's a square symbol).
    // Let's crop a square region from the left side of width equal to height.
    const cropSize = metadata.height;
    
    await sharp(imgPath)
      .extract({ left: 0, top: 0, width: cropSize, height: cropSize })
      .toFile(imgPath + '.g_square.png');
      
    // Replace original
    const fs = require('fs');
    fs.unlinkSync(imgPath);
    fs.renameSync(imgPath + '.g_square.png', imgPath);
    console.log('Success! Cropped "G" icon square from left side and replaced favicon.');
  })
  .catch(err => {
    console.error(err);
  });
