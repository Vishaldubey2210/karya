const fs = require('fs');
let code = fs.readFileSync('lib/servicesData.ts', 'utf8');
code = code.split('"category": "creative"').join('"category": "design"');
code = code.split("'category': 'creative'").join("'category': 'design'");
fs.writeFileSync('lib/servicesData.ts', code, 'utf8');
console.log('Category creative successfully replaced with design!');
