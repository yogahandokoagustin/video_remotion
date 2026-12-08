const fs = require('fs');
const path = require('path');

const binDir = path.join(__dirname, '..', 'node_modules', '.bin');

if (fs.existsSync(binDir)) {
  try {
    const files = fs.readdirSync(binDir);
    for (const file of files) {
      if (file.endsWith('.cmd')) {
        const filePath = path.join(binDir, file);
        try {
          const content = fs.readFileSync(filePath, 'utf8');
          if (content.includes('SET dp0=%~dp0')) {
            const patched = content.replace(/SET dp0=%~dp0/g, 'SET "dp0=%~dp0"');
            fs.writeFileSync(filePath, patched, 'utf8');
          }
        } catch (e) {
          // Ignore individual write errors
        }
      }
    }
  } catch (err) {
    // Ignore directory errors
  }
}
