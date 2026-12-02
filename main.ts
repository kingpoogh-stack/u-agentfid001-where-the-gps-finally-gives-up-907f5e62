import * as fs from 'fs';
import * as path from 'path';

const line = 'Parking garage level 3 detected: locking doors and booking an Uber for myself.\n';

const outputPath = '/output/entry.txt';
const outputDir = path.dirname(outputPath);

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

fs.writeFileSync(outputPath, line, 'utf-8');

console.log('Line written:', line.trim());
console.log('Character count:', line.trim().length);
