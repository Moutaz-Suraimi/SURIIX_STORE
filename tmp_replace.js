const fs = require('fs');
const path = require('path');

const srcDir = path.resolve(__dirname, '../sluisweb-digital/src');

function walk(dir) {
    fs.readdirSync(dir).forEach(f => {
        const p = path.join(dir, f);
        if (fs.statSync(p).isDirectory()) {
            walk(p);
        } else if (p.endsWith('.tsx') || p.endsWith('.ts')) {
            let c = fs.readFileSync(p, 'utf8');
            let newC = c
                .replace(/===\s*['"]nl['"]/g, '=== "ar"')
                .replace(/lang=['"]nl['"]/g, 'lang="ar"')
                .replace(/hrefLang=['"]nl['"]/g, 'hrefLang="ar"');
            
            if (c !== newC) {
                fs.writeFileSync(p, newC);
                console.log(`Replaced in ${p}`);
            }
        }
    });
}
walk(srcDir);
console.log("Done");
