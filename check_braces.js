const fs = require('fs');
const content = fs.readFileSync(String.raw`C:\Users\晓月\Desktop\末日拾荒者_网页版.html`, 'utf8');
const m = content.match(/<script>([\s\S]*?)<\/script>/);
if (!m) { console.log('No script found'); process.exit(1); }
const js = m[1];
let depth = 0;
const lines = js.split('\n');
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  for (const c of line) {
    if (c === '{') depth++;
    if (c === '}') depth--;
  }
}
console.log('Final brace depth:', depth);
if (depth !== 0) console.log('WARNING: brace depth should be 0!');

// Also check for function definitions vs references
const funcDefs = js.match(/^function\s+(\w+)/gm) || [];
console.log('\nFunction definitions:', funcDefs.length);
const funcNames = funcDefs.map(f => f.replace('function ', ''));
console.log(funcNames.join(', '));
