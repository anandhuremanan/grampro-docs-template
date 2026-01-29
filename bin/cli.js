#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const projectName = process.argv[2] || 'grampro-docs';
const currentDir = process.cwd();
const projectDir = path.join(currentDir, projectName);

if (fs.existsSync(projectDir)) {
  console.error(`Error: Directory ${projectName} already exists.`);
  process.exit(1);
}

console.log(`Creating a new Grampro Docs project in ${projectDir}...`);

// Create project directory
fs.mkdirSync(projectDir, { recursive: true });

// Copy template files
const templateDir = path.join(__dirname, '../template');

function copyRecursiveSync(src, dest) {
  const exists = fs.existsSync(src);
  const stats = exists && fs.statSync(src);
  const isDirectory = exists && stats.isDirectory();

  if (isDirectory) {
    fs.mkdirSync(dest, { recursive: true });
    fs.readdirSync(src).forEach((childItemName) => {
      copyRecursiveSync(path.join(src, childItemName), path.join(dest, childItemName));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

copyRecursiveSync(templateDir, projectDir);


// Rename _gitignore to .gitignore
// npm renames .gitignore to .npmignore on publish, so we use _gitignore in the template
const gitignoreSource = path.join(projectDir, '_gitignore');
const gitignoreDest = path.join(projectDir, '.gitignore');

if (fs.existsSync(gitignoreSource)) {
  fs.renameSync(gitignoreSource, gitignoreDest);
}


console.log('Installing dependencies...');
execSync('npm install', { stdio: 'inherit', cwd: projectDir });

console.log('\nSuccess! Your new documentation project is ready.');
console.log(`\ncd ${projectName}`);
console.log('npm run dev');
