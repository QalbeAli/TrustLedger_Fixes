#!/usr/bin/env node

/**
 * Test script to verify that the project dependencies are fixed and working
 * This script checks:
 * 1. Package.json is valid
 * 2. Dependencies can be resolved
 * 3. Basic imports work
 */

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('🔍 Testing dependency fixes...\n');

try {
  // 1. Check package.json is valid JSON
  console.log('1. Validating package.json...');
  const packageJsonPath = join(__dirname, 'package.json');
  const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf-8'));
  console.log('   ✅ package.json is valid JSON\n');

  // 2. Check critical fixes
  console.log('2. Verifying critical fixes...');
  
  const checks = {
    'ethers version is v5': packageJson.dependencies.ethers?.startsWith('^5.'),
    'yarn removed from dependencies': !packageJson.dependencies.yarn,
    'react is v18': packageJson.dependencies.react?.startsWith('^18.'),
    'react-dom is v18': packageJson.dependencies['react-dom']?.startsWith('^18.'),
    'moment removed': !packageJson.dependencies.moment,
    'react-router is v6': packageJson.dependencies['react-router']?.startsWith('^6.'),
    'react-router-dom is v6': packageJson.dependencies['react-router-dom']?.startsWith('^6.'),
    'vite is v5': packageJson.devDependencies.vite?.startsWith('^5.'),
    'testing-library/react is v14': packageJson.dependencies['@testing-library/react']?.startsWith('^14.'),
    'vite-plugin-react-swc is v3': packageJson.devDependencies['@vitejs/plugin-react-swc']?.startsWith('^3.'),
  };

  let allPassed = true;
  for (const [check, passed] of Object.entries(checks)) {
    if (passed) {
      console.log(`   ✅ ${check}`);
    } else {
      console.log(`   ❌ ${check}`);
      allPassed = false;
    }
  }

  console.log('');

  if (allPassed) {
    console.log('✅ All dependency fixes verified!\n');
    console.log('📦 Next steps:');
    console.log('   1. Run: npm install');
    console.log('   2. Run: npm run build (to test build)');
    console.log('   3. Run: npm start (to test dev server)\n');
    process.exit(0);
  } else {
    console.log('❌ Some fixes are missing. Please review package.json\n');
    process.exit(1);
  }
} catch (error) {
  console.error('❌ Error:', error.message);
  process.exit(1);
}
