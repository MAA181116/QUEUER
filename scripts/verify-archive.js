import { access } from 'node:fs/promises';

const requiredFiles = [
  'index.html',
  'src/app.js',
  'src/queueUtils.js',
  'src/styles.css',
  'scripts/dev-server.js',
  'scripts/build.js',
  'test/queueUtils.test.js',
  'package.json',
];

const missing = [];
for (const file of requiredFiles) {
  try {
    await access(file);
  } catch {
    missing.push(file);
  }
}

if (missing.length) {
  console.error(`Missing required source files:\n- ${missing.join('\n- ')}`);
  process.exit(1);
}

console.log(`Archive check passed. Found ${requiredFiles.length} required source files, including index.html.`);
