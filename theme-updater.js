import fs from 'fs';
import path from 'path';

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function (file) {
        file = dir + '/' + file;
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(file));
        } else {
            if (file.endsWith('.tsx') || file.endsWith('.ts')) {
                results.push(file);
            }
        }
    });
    return results;
}

const files = walk('./src');

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;

    // Background replacements
    content = content.replace(/(?<![:\w-])bg-black(?!\/)/g, 'bg-neutral-50 dark:bg-zinc-950');
    content = content.replace(/(?<![:\w-])bg-white(?!\/)/g, 'bg-zinc-950 dark:bg-white');

    // Background with opacity
    content = content.replace(/bg-black\/(\d+)/g, 'bg-white/$1 dark:bg-black/$1');

    // Text color replacements
    content = content.replace(/(?<![:\w-])text-white(?!\/)/g, 'text-neutral-900 dark:text-white');
    content = content.replace(/(?<![:\w-])text-black(?!\/)/g, 'text-white dark:text-black');

    // Border replacements
    content = content.replace(/(?<![:\w-])border-white\/(\d+)/g, 'border-neutral-200 dark:border-white/$1');

    // Gray text (to adjust contrast)
    content = content.replace(/(?<![:\w-])text-gray-400(?!\/)/g, 'text-neutral-600 dark:text-gray-400');
    content = content.replace(/(?<![:\w-])text-gray-300(?!\/)/g, 'text-neutral-700 dark:text-gray-300');

    // Specific overrides for UI stability where white makes sense on dark mode
    // But wait, the regex above handles generic tokens.

    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        console.log(`Updated ${file}`);
    }
});

console.log('Done replacing theme variables.');
