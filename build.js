const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const src = path.join(root, 'src');
const out = path.join(root, 'www');

if (!fs.existsSync(path.join(src, 'index.html'))) {
  throw new Error('Missing src/index.html');
}
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.copyFileSync(path.join(src, 'index.html'), path.join(out, 'index.html'));
console.log('Cube Tracker web app copied to www/');
