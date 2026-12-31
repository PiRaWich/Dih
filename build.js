
const fs = require('fs');
const path = require('path');

const root = __dirname;
const src = path.join(root, 'index.html');
const out = path.join(root, 'www');

if (!fs.existsSync(src)) {
  throw new Error('Missing index.html');
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

fs.copyFileSync(src, path.join(out, 'index.html'));

console.log('Cube Tracker web app copied to www/');
