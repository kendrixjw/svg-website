import fs from 'node:fs';
let p='src/styles.css',s=fs.readFileSync(p,'utf8');
const start=s.indexOf('/* Original SVG capability system.');
const end=s.indexOf('* { box-sizing:',start);
const block=s.slice(start,end);
s=s.slice(0,start)+s.slice(end)+'\n'+block+`\n
.mission-band.compact-mission { background:linear-gradient(120deg,#071525,#16304F); color:#F5F1E8; border-top:1px solid #C89B3C; }
.compact-mission p { color:#F5F1E8; }
.compact-mission .button.secondary { color:#F5F1E8; border-color:#9DB0C4; }
.footer-grid { grid-template-columns:1.4fr 1fr 1fr; }
@media(max-width:768px) { .footer-grid { grid-template-columns:1fr; } .compact-hero .hero-grid { gap:28px; } .compact-services .card { padding:24px; } }
`;
fs.writeFileSync(p,s);
p='templates/home.html';s=fs.readFileSync(p,'utf8').replace('<div class="capability-map"','<aside class="capability-map"').replace('Explore the connected disciplines behind every engagement.</p>\n  </div>','Explore the connected disciplines behind every engagement.</p>\n  </aside>');fs.writeFileSync(p,s);
