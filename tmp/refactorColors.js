const fs = require('fs');
const path = require('path');

const directoryPath = path.join(__dirname, '../frontend/src');

function replaceColorsInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Background replacements
  content = content.replace(/bg-slate-950/g, 'bg-darknavy');
  content = content.replace(/bg-slate-900\/50/g, 'bg-mutedblue/20');
  content = content.replace(/bg-slate-900/g, 'bg-darknavy');
  content = content.replace(/bg-slate-800\/40/g, 'bg-mutedblue/30');
  content = content.replace(/bg-slate-800/g, 'bg-mutedblue');
  content = content.replace(/bg-slate-50/g, 'bg-cream/10');
  content = content.replace(/bg-slate-100/g, 'bg-cream/20');

  // Text replacements
  content = content.replace(/text-slate-100/g, 'text-cream');
  content = content.replace(/text-slate-200/g, 'text-cream/90');
  content = content.replace(/text-slate-300/g, 'text-cream/80');
  content = content.replace(/text-slate-400/g, 'text-lightblue');
  content = content.replace(/text-slate-500/g, 'text-lightblue/70');
  content = content.replace(/text-slate-900/g, 'text-darknavy');
  content = content.replace(/text-white/g, 'text-cream');
  
  // Gradients
  content = content.replace(/from-indigo-600/g, 'from-mutedblue');
  content = content.replace(/to-fuchsia-600/g, 'to-lightblue');
  content = content.replace(/from-indigo-500/g, 'from-mutedblue');
  content = content.replace(/to-purple-600/g, 'to-lightblue');
  content = content.replace(/from-indigo-400/g, 'from-lightblue');
  content = content.replace(/to-purple-400/g, 'to-mutedblue');
  content = content.replace(/to-fuchsia-500/g, 'to-lightblue');
  
  // Borders and interaction
  content = content.replace(/border-slate-800/g, 'border-mutedblue');
  content = content.replace(/border-white\/10/g, 'border-lightblue/20');
  content = content.replace(/border-white\/5/g, 'border-lightblue/10');
  
  content = content.replace(/hover:text-indigo-400/g, 'hover:text-cream');
  content = content.replace(/hover:text-white/g, 'hover:text-cream');
  content = content.replace(/hover:bg-slate-800/g, 'hover:bg-mutedblue/80');
  content = content.replace(/hover:bg-indigo-700/g, 'hover:bg-mutedblue/80');
  
  content = content.replace(/ring-indigo-500/g, 'ring-lightblue');
  content = content.replace(/shadow-indigo-500\/20/g, 'shadow-lightblue/20');
  content = content.replace(/shadow-indigo-500\/30/g, 'shadow-lightblue/30');
  content = content.replace(/shadow-indigo-500\/40/g, 'shadow-lightblue/40');
  
  fs.writeFileSync(filePath, content, 'utf8');
}

function processDirectory(directory) {
  const files = fs.readdirSync(directory);
  
  files.forEach(file => {
    const fullPath = path.join(directory, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.jsx')) {
      console.log(`Updating colors in ${file}...`);
      replaceColorsInFile(fullPath);
    }
  });
}

console.log("Starting theme overhaul mapping...");
processDirectory(directoryPath);
console.log("Complete!");
