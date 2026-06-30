#!/usr/bin/env node
import fs from 'fs';
import path from 'path';

const filesToRemove = ['package-lock.json', 'yarn.lock'];

// Remove unnecessary lock files
filesToRemove.forEach(file => {
  const filePath = path.join(process.cwd(), file);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    console.log(`Removed ${file}`);
  }
});

// Check if using pnpm
const userAgent = process.env.npm_config_user_agent || '';
if (!userAgent.startsWith('pnpm/')) {
  console.error('Use pnpm instead');
  process.exit(1);
}

console.log('Preinstall check passed');
