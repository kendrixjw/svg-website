import {readFile, writeFile, mkdir} from 'node:fs/promises';
import path from 'node:path';
const root = path.resolve('svg-website');
const read = p => readFile(path.join(root,p),'utf8');
const backup = 'review/before-check-3';
await mkdir(path.join(root,backup),{recursive:true});
for (const [source,target] of [['index.html','home.html'],['work.html','work.html'],['ventures/index.html','ventures-index.html']]) {
  await writeFile(path.join(root,backup,target),await read('templates/'+target));
  const html = await read(source);
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/);
  if (!main) throw new Error('Missing main: '+source);
  await writeFile(path.join(root,'templates',target), main[1].trim()+'\n');
}
await writeFile(path.join(root,backup,'styles.css'),await read('src/styles.css'));
await writeFile(path.join(root,'src/styles.css'),await read('styles.css'));
await writeFile(path.join(root,backup,'footer.html'),await read('templates/partials/footer.html'));
const original = await read('index.html');
const footer = original.match(/<footer[\s\S]*?<\/footer>/)[0].replace(/© 2026|&copy; 2026/,'&copy; {{year}}');
await writeFile(path.join(root,'templates/partials/footer.html'),footer+'\n<script src="/site.js" defer></script>\n');
console.log('Restored original home, work, venture roster, footer, and responsive design system. Backups saved in '+backup);
