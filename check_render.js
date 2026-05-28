// Minimal browser simulation to check if showScreen works
const fs = require('fs');
const content = fs.readFileSync(String.raw`C:\Users\晓月\Desktop\末日拾荒者_网页版.html`, 'utf8');

// Extract script content
const m = content.match(/<script>([\s\S]*?)<\/script>/);
if (!m) { console.log('No script'); process.exit(1); }
const js = m[1];

// Create mock DOM
const mockPanel = { innerHTML: '', id: 'gamePanel' };
const mockDoc = {
  getElementById: (id) => {
    if (id === 'gamePanel') return mockPanel;
    if (id === 'statusBar' || id === 'charPanel') return { style: { display: 'none' }, classList: { add: ()=>{}, remove: ()=>{} } };
    if (id.startsWith('stat') || id === 'hpBar' || id === 'staminaBar' || id === 'capBar' || id === 'charStatus' || id === 'charWeapon' || id === 'charHead' || id === 'charArmL' || id === 'charArmR' || id === 'charWrapper' || id === 'petBadge') return { textContent: '', innerHTML: '', style: {}, className: '' };
    if (id === 'toasts') return { innerHTML: '' };
    return null;
  },
  addEventListener: () => {},
};

// Replace document and window
global.document = mockDoc;
global.window = { setTimeout, clearTimeout, Math, Date };
global.console = console;

// Now run the JS
try {
  eval(js);
  // Trigger the DOMContentLoaded handler manually
  showScreen('diff-select');
  if (mockPanel.innerHTML && mockPanel.innerHTML.length > 10) {
    console.log('SUCCESS: diff-select screen rendered, HTML length:', mockPanel.innerHTML.length);
    // Check for buttons
    const btnCount = (mockPanel.innerHTML.match(/<button/g) || []).length;
    console.log('Buttons found:', btnCount);
  } else {
    console.log('WARNING: Panel HTML is empty or too short:', mockPanel.innerHTML.length);
    console.log('Content:', mockPanel.innerHTML.substring(0, 200));
  }
} catch (e) {
  console.log('RUNTIME ERROR:', e.message);
  console.log('Stack:', e.stack?.substring(0, 500));
}
