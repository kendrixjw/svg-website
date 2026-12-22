import fs from 'node:fs';
const read = p => fs.readFileSync(p,'utf8');
const write = (p,s) => fs.writeFileSync(p,s);
const caps = [
 ['Strategic Planning','consulting','Define priorities, risks, and a practical path to delivery.'],
 ['Engineering','consulting','Translate technical requirements into dependable systems.'],
 ['Project Management','consulting','Coordinate scope, schedules, resources, and accountable delivery.'],
 ['Systems Integration','integration','Connect applications with reliable information flows.'],
 ['Workflow Automation','integration','Reduce repetitive work with purposeful automation.'],
 ['Product Development','web-design','Move from a clear concept to a tested digital experience.']
];
write('templates/home.html',`<section class="hero compact-hero">
 <div class="container hero-grid">
  <div class="hero-copy"><p class="eyebrow">Veteran-owned · Engineering &amp; technology consulting</p>
   <h1><span>Strategy.</span> <span>Technology.</span> <em>Execution.</em></h1>
   <p class="hero-text">Sovereign Valor Group delivers engineering expertise, intelligent systems, workflow automation, and disciplined project execution to help organizations achieve measurable results.</p>
   <div class="hero-actions"><a class="button primary" href="/contact.html" data-event="consultation_click" data-cta-location="hero">Schedule a Consultation</a><a class="button secondary" href="/services.html">Explore Our Services</a></div>
   <p class="hero-signature">Honor in planning. Valor in execution.</p>
  </div>
  <div class="capability-map" aria-label="Explore our capabilities">
   <div class="map-diagram" aria-hidden="true"><svg viewBox="0 0 480 400"><g fill="none" stroke="#C89B3C"><circle cx="240" cy="200" r="130" opacity=".25"/><circle cx="240" cy="200" r="88" opacity=".3"/><path class="data-path" d="M240 200L70 60M240 200L410 60M240 200L50 200M240 200L430 200M240 200L70 340M240 200L410 340"/></g></svg><img src="/assets/logos/svg-logo-mark.png" width="112" height="112" alt=""/></div>
   <div class="capability-nodes">${caps.map(([name,id,desc],i)=>`<a class="capability-node node-${i}" href="/services.html#${id}" data-description="${desc}" aria-describedby="capability-description">${name}</a>`).join('')}</div>
   <p id="capability-description">Explore the connected disciplines behind every engagement.</p>
  </div>
 </div>
</section>
<section class="credentials-strip" aria-label="Leadership experience"><div class="container credentials-grid">
 <div><strong>20+ years</strong><span>Engineering &amp; project delivery</span></div><div><strong>$85M</strong><span>Programs directed by our founder</span></div><div><strong>Veteran-owned</strong><span>Military discipline. Practical leadership.</span></div><div><strong>From plan to delivery</strong><span>One accountable partner</span></div>
</div></section>
<section id="services" class="section container compact-services"><div class="section-heading reveal"><p class="eyebrow">Expertise with purpose</p><h2>Complex challenges. Clear solutions.</h2></div><div class="service-grid">
{{#each site.services}}<article class="card service-card reveal"><div class="service-icon" aria-hidden="true">{{{iconSvg}}}</div><h3>{{name}}</h3><p>{{short}}</p><a class="button ghost" href="/services.html#{{id}}" data-event="service_click" data-service-name="{{name}}" data-cta-location="home_services">Explore service &rarr;</a></article>{{/each}}
</div></section>
<section class="mission-band compact-mission"><div class="container mission-grid"><div><p class="eyebrow">Your next chapter</p><h2>Turn Strategy Into Results.</h2></div><div><p>Partner with a veteran-owned technology and consulting company built on engineering excellence, accountability, and execution.</p><div class="mission-actions"><a class="button primary" href="/contact.html" data-event="consultation_click" data-cta-location="home_mission">Schedule a Consultation</a><a class="button secondary" href="/work.html">View Our Work</a></div></div></div></section>`);
let footer=read('templates/partials/footer.html');
footer=footer.replace(/        <div>\s*<h2>Ventures<\/h2>[\s\S]*?<\/div>/,'');
write('templates/partials/footer.html',footer);
let work=read('templates/work.html');
work=work.replace(/<h1>[\s\S]*?<\/h1>/,'<h1>Experience that brings <em>clarity to complexity.</em></h1>').replace(/<p>Strategy is only useful[\s\S]*?<\/p>/,'<p>Engineering, program leadership, and systems delivery experience inform every engagement. The professional background below describes our founder’s prior roles, not contracts awarded to Sovereign Valor Group LLC.</p>');
work=work.replace(/{{#each site.work}}[\s\S]*?{{\/each}}/,`<article class="card reveal"><h2>Engineering &amp; quality</h2><p>Six years as a Lead Test Engineer at Texas Instruments, with responsibility for test strategy, release readiness, and cross-functional issue resolution.</p></article><article class="card reveal"><h2>Program leadership</h2><p>Our founder’s background includes more than 20 technology installation projects and $85M in programs directed, coordinating customers, contractors, resources, and schedules.</p></article><article class="card reveal"><h2>Disciplined delivery</h2><p>Military communications experience and graduate project-management education support a practice grounded in requirements, technical documentation, risk management, and accountable execution.</p></article>`);
work=work.replace(/Each of these started[\s\S]*?the standard does not change\./,'We begin with objectives, milestones, risks, and a definition of done. Architecture, implementation, documentation, and quality assurance follow a shared delivery plan. Explore our <a href="/ventures/">Ventures</a> for our proprietary product portfolio.');
write('templates/work.html',work);
let about=read('templates/about.html').replace('href="/work.html"','href="/ventures/"').replace('work page</a>','Ventures page</a>');write('templates/about.html',about);
let ventures=JSON.parse(read('data/ventures.json'));
if(!ventures.some(v=>v.id==='businessos')) ventures.unshift({id:'businessos',name:'BusinessOS',code:'BOS',category:'AI-Powered Business Management Platform',status:'In Development',url:null,ogImage:'/assets/og-image.png',ogAlt:'BusinessOS — a Sovereign Valor Group venture in development.',tagline:'One intelligent platform. Your entire business.',metaDescription:'BusinessOS is an AI-powered business management platform in development by Sovereign Valor Group. Explore its planned capabilities and product direction.',ogDescription:'One intelligent platform. Your entire business. In development by Sovereign Valor Group.',atAGlance:['In development — not a launched product','Designed for entrepreneurs and growing organizations','Unified business operations','Planned AI-assisted workflows'],sectionEyebrow:'The product vision',sectionHeading:'A connected foundation for your business.',cards:[{title:'The Vision',body:'BusinessOS is being developed to help entrepreneurs, small businesses, and growing organizations manage operations, automate workflows, centralize business intelligence, and make informed decisions.'},{title:'Planned Capabilities',body:'AI assistants, customer relationships, project management, workflow automation, and business analytics. These are planned capabilities, not a promise of current availability.'},{title:'Planned Intelligence Tools',body:'Financial and marketing intelligence, funding and grants, government contracting, and contract and legal document assistance are part of the product vision.'}],closing:'BusinessOS is in development. Contact SVG to learn about the product direction. Public product access will be linked after verification.'});
write('data/ventures.json',JSON.stringify(ventures,null,2)+'\n');
let row=read('templates/partials/venture-row.html').replace('class="venture reveal"','class="venture reveal" data-status="{{status}}" data-category="{{category}}"');write('templates/partials/venture-row.html',row);
let vi=read('templates/ventures-index.html').replace('<div class="roster">',`<div class="venture-filters" hidden><label>Development status<select id="venture-status"><option value="">All statuses</option>${[...new Set(ventures.map(v=>v.status))].map(s=>`<option>${s}</option>`).join('')}</select></label><label>Category<select id="venture-category"><option value="">All categories</option>${ventures.map(v=>`<option>${v.category}</option>`).join('')}</select></label><button class="button secondary" id="venture-reset" type="button">Reset filters</button></div><p id="venture-count" role="status" aria-live="polite">7 ventures</p><div class="roster">`);write('templates/ventures-index.html',vi);
let build=read('build.mjs').replace('function orgJsonLd() {','function orgJsonLd(includeVentures = false) {').replace('owns: ventures.map','owns: (includeVentures ? ventures : []).map').replace('...ventures.map((v) => ({','...(includeVentures ? ventures : []).map((v) => ({');
build=build.replace(/"Seven products designed, built and deployed[^\n]+/, '"Engineering, program leadership, systems integration, and delivery experience behind Sovereign Valor Group’s professional services.",').replace('Seven products. Built, shipped, and running. Proof of delivery, not case studies written after the fact.','Engineering experience, program leadership, and disciplined professional delivery.');
build=build.replace('template: "ventures-index.html",','template: "ventures-index.html",\n  jsonld: orgJsonLd(true),').replace('including Devotion After Victory','including BusinessOS, Devotion After Victory');
build=build.replace('data: { venture: v },',`jsonld: JSON.stringify({"@context":"https://schema.org","@type":"SoftwareApplication",name:v.name,description:v.metaDescription,applicationCategory:v.category,creativeWorkStatus:v.status,url:site.origin+v.href,creator:{"@type":"Organization",name:site.legalName}}),\n    data: { venture: v },`);
write('build.mjs',build);
