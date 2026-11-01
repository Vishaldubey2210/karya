const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'lib', 'servicesData.ts');
let code = fs.readFileSync(filePath, 'utf8');

// Parse the array
const match = code.match(/export const ALL_MARKETPLACE_SERVICES: MarketplaceService\[\] = \[([\s\S]*?)\];\s*$/);
if (!match) {
  console.error('Failed to match ALL_MARKETPLACE_SERVICES array');
  process.exit(1);
}

const currentArrayText = '[' + match[1] + ']';
let services = JSON.parse(currentArrayText);
console.log('Original count:', services.length);

const seen = new Map();
let fixedCount = 0;

services = services.map((s, idx) => {
  if (s.title === 'C# Programming Projects') {
    s.id = 'ks-csharp-programming-projects';
    s.slug = 'csharp-programming-projects';
    fixedCount++;
  } else if (seen.has(s.id)) {
    // Generate unique id and slug
    const suffix = s.category ? `-${s.category}` : `-v2`;
    let newId = `${s.id}${suffix}`;
    let newSlug = `${s.slug}${suffix}`;
    
    // Ensure absolutely unique
    let counter = 2;
    while (seen.has(newId)) {
      newId = `${s.id}${suffix}-${counter}`;
      newSlug = `${s.slug}${suffix}-${counter}`;
      counter++;
    }
    
    console.log(`Fixing duplicate ID at index ${idx}: ${s.id} -> ${newId} (${s.title})`);
    s.id = newId;
    s.slug = newSlug;
    fixedCount++;
  }
  seen.set(s.id, idx);
  return s;
});

console.log('Total fixed IDs:', fixedCount);
const newArrayText = JSON.stringify(services, null, 2);
const updatedCode = code.slice(0, match.index) +
  'export const ALL_MARKETPLACE_SERVICES: MarketplaceService[] = ' +
  newArrayText +
  ';\n';

fs.writeFileSync(filePath, updatedCode, 'utf8');
console.log('Updated servicesData.ts with unique IDs');
