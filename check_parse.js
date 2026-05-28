const fs = require('fs');
const content = fs.readFileSync(String.raw`C:\Users\晓月\Desktop\末日拾荒者_网页版.html`, 'utf8');
const m = content.match(/<script>([\s\S]*?)<\/script>/);
if (!m) { console.log('No script found'); process.exit(1); }
const js = m[1];

// Try to parse it
try {
  new Function(js);
  console.log('JS parses OK (no syntax errors)');
} catch (e) {
  console.log('JS PARSE ERROR:', e.message);
  // Find the approximate line
  const lines = js.split('\n');
  // Try progressively larger chunks to find the error location
  for (let end = lines.length; end > 0; end -= 10) {
    try {
      new Function(lines.slice(0, end).join('\n'));
      console.log(`Error is after line ${end} in the JS block`);
      break;
    } catch(e2) {
      // continue
    }
  }
}
