const fs = require('fs');
const path = require('path');
const srcDir = 'C:\\Users\\rohit\\.gemini\\antigravity\\brain\\4706f75a-74af-4812-9e5f-d66210a91404';
const destDir = path.join(__dirname, 'public');

if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir);
}

fs.copyFileSync(path.join(srcDir, 'ai_dashboard_ui_1772515744547.png'), path.join(destDir, 'ai_dashboard_ui.png'));
fs.copyFileSync(path.join(srcDir, 'abstract_ai_neural_1772515760018.png'), path.join(destDir, 'abstract_ai_neural.png'));
fs.copyFileSync(path.join(srcDir, 'hero_ai_core_1772515786505.png'), path.join(destDir, 'hero_ai_core.png'));
console.log('Images copied successfully.');
