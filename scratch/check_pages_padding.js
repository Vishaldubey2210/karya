const fs = require('fs');
const path = require('path');

function checkDir(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, f.name);
    if (f.isDirectory() && f.name !== 'node_modules' && f.name !== '.next') {
      checkDir(full);
    } else if (f.isFile() && f.name === 'page.tsx') {
      const c = fs.readFileSync(full, 'utf8');
      const m = c.match(/<main[^>]*className=["']([^"']*)["']/);
      console.log(full, '-->', m ? m[1] : 'NO MAIN OR NO CLASSNAME');
    }
  }
}
checkDir('app');
