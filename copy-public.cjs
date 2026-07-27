const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');
const distDir = path.join(__dirname, '.vuepress', 'dist');

if (fs.existsSync(publicDir)) {
  const files = fs.readdirSync(publicDir);
  for (const file of files) {
    const src = path.join(publicDir, file);
    const dst = path.join(distDir, file);
    fs.copyFileSync(src, dst);
    console.log('Copied: ' + file);
  }
}
