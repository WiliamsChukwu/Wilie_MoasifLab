(()=>{'use strict';
const D=window.SITE, DOMAIN='https://williamschukwu.com';
const paths=[['Home','/'],['About','/about'],['Research','/research'],['Teaching','/teaching'],['Service & Outreach','/service-outreach'],['Awards','/awards'],['Mentoring','/mentoring'],['Conferences & Workshops','/conferences-workshops'],['MOSAIF Lab','/mosaif-lab'],['Download CV','/downloads']];
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function route(){let p=decodeURI(location.pathname).replace(/\/$/,'')||'/';return D.pages[p]?p:null}
function nav(path){return paths.map(([n,u])=>`<a href="${u}" data-link class="${path===u?'active':''}"${path===u?' aria-current="page"':''}>${n}</a>`).join('')}
function profileLinks(){return `<div class="profile-links" aria-label="Academic profiles">${D.profiles.map(([n,u])=>`<a class="text-link" href="${u}" target="_blank" rel="noopener noreferrer">${n} <span aria-hidden="true">↗</span></a>`).join('')}</div>`}
function cvLink(label='Download CV'){return `<a class="text-link" href="${D.cv.file}" download="${D.cv.filename}">${label} <span aria-hidden="true">↓</span></a>`}
function art(type='surface'){if(type==='portrait')return `<div class="portrait-art"><svg class="contours" viewBox="0 0 600 460" aria-hidden="true"><path d="M0 270 C100 30 190 450 300 190S500 30 600 210M0 310C90 70 200 490 310 220S510 70 600 240M0 350C90 110 210 520 320 250S520 110 600 270"/></svg><img src="/Chidozie-Williams-Chukwu-PhD-Fac-Headshot.avif" alt="Professional portrait of Chidozie Williams Chukwu, PhD"/><span class="art-note">MATHEMATICS · DATA · HEALTH</span></div>`; if(type==='globe')return `<svg class="globe" viewBox="0 0 420 350" role="img" aria-label="Decorative scientific network and epidemiological curves"><circle cx="160" cy="165" r="125"/><ellipse cx="160" cy="165" rx="53" ry="125"/><ellipse cx="160" cy="165" rx="95" ry="125"/><path d="M37 165h246M50 105h220M50 225h220M60 76L260 254M75 255L250 78M91 51L270 226"/><path class="land" d="M132 74l28 15 5 29 20 16-12 27-20 15-5 38-18 30-13-29-8-30 11-23-18-23 4-34z"/><path d="M286 290 C315 290 320 286 333 273S355 214 373 235s20 55 43 51M290 315h120M298 265V330"/></svg>`;return `<svg class="surface" viewBox="0 0 620 490" role="img" aria-label="Decorative mathematical surface and contour lines"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="var(--copper)"/><stop offset="1" stop-color="var(--accent)"/></linearGradient></defs><g class="contour-lines"><path d="M0 365C100 280 128 412 230 325S370 375 470 260s105-5 150-50M0 398c100-85 128 47 230-40s140 50 240-65 105-5 150-50M0 430c100-85 128 47 230-40s140 50 240-65 105-5 150-50"/></g><path class="mesh-fill" d="M56 292C130 200 155 55 234 105s58 226 127 202 96-217 155-165 10 149 62 171c-93 46-172-8-256 40S134 420 56 292Z"/><g class="mesh"><path d="M56 292C130 200 155 55 234 105s58 226 127 202 96-217 155-165 10 149 62 171M63 317C140 227 164 88 239 137s60 210 128 185 96-193 153-144 13 128 56 153M76 344C149 254 175 122 246 169s61 188 127 167 98-168 148-120 16 106 44 125M92 370C164 285 187 155 255 200s63 164 128 146 96-136 140-95 13 76 22 89"/><path d="M90 256q170 15 470 105M122 206q170 23 440 140M154 159q155 30 405 185M190 121q132 34 350 216M228 102q112 63 284 229M280 158q-17 93-3 216M346 164q-39 100-25 201M414 158q-53 102-60 177M475 151q-46 96-66 148M530 164q-33 63-39 112"/></g><text x="58" y="85">∂u/∂t = D∇²u + f(u,x,t)</text><text x="115" y="419">R₀</text><text x="485" y="415">β(t)</text></svg>`}

function areaList(){return `<div class="areas">${D.research.map((a,i)=>`<a id="theme-${i+1}" class="area" href="/research#theme-${i+1}" data-link><span class="num">0${i+1}</span><span><b>${esc(a[0])}</b><small>${esc(a[1])}</small></span><span class="arrow" aria-hidden="true">↗</span></a>`).join('')}</div>`}
function citation(p){return `${p.authors} (${p.year}). ${p.title}. ${p.venue}.`}
function pubs(searchable=false,limit=null){
 const list=limit?D.publications.slice(0,limit):D.publications;
 const years=[...new Set(D.publications.map(x=>x.year))];
 const areas=[...new Set(D.publications.map(x=>x.area).filter(Boolean))];
 const types=[...new Set(D.publications.map(x=>x.type).filter(Boolean))];
 const controls=searchable?`<div class="pub-controls"><label>Search publications <input id="pub-search" type="search" placeholder="Title, author, or journal"></label><label>Year <select id="pub-year"><option value="">All years</option>${years.map(y=>`<option>${y}</option>`).join('')}</select></label><label>Research area <select id="pub-area"><option value="">All areas</option>${areas.map(a=>`<option>${esc(a)}</option>`).join('')}</select></label><label>Type <select id="pub-type"><option value="">All types</option>${types.map(a=>`<option>${esc(a)}</option>`).join('')}</select></label></div>`:'';
 return `${controls}<div class="publication-list">${list.map(p=>`<article class="publication" data-year="${p.year}" data-area="${esc(p.area||'')}" data-type="${esc(p.type||'')}" data-search="${esc((p.title+' '+p.authors+' '+p.venue).toLowerCase())}"><span class="pub-year">${p.year}</span><div><h3>${esc(p.title)}</h3><p class="pub-authors">${esc(p.authors)}</p><p>${esc(p.venue)}</p><button class="text-button abstract-toggle" type="button" aria-expanded="false">Details <span aria-hidden="true">＋</span></button> <button class="text-button copy-reference" type="button" data-reference="${esc(citation(p))}">Copy citation</button><p class="abstract" hidden>${esc(citation(p))}<br><span>${esc(p.area)} · ${esc(p.type)}</span></p></div></article>`).join('')}</div><p class="pub-empty note" hidden>No publications match those filters.</p><span class="sr-only copy-status" aria-live="polite"></span>`;
}
function courses(limit=null){const list=limit?D.courses.slice(0,limit):D.courses;return `<div class="course-grid">${list.map(c=>limit?`<a href="/teaching#courses" data-link class="course"><span class="course-icon" aria-hidden="true">${c[2]}</span><span><b>${esc(c[0])}</b><small>${esc(c[1])}</small></span><i aria-hidden="true">↗</i></a>`:`<article class="course"><span class="course-icon" aria-hidden="true">${c[2]}</span><span><b>${esc(c[0])}</b><small>${esc(c[1])}</small></span></article>`).join('')}</div>`}
function timeline(){return `<div class="timeline">${D.timeline.map(x=>`<article><time>${esc(x[0])}</time><div><b>${esc(x[1])}</b><small>${esc(x[2])}</small></div></article>`).join('')}</div>`}
function pillarList(){return `<div class="pillars">${D.pillars.map((p,i)=>`<div><span class="pillar-icon" aria-hidden="true">${['⌘','⚙','◉','✳','♧'][i]}</span><span>${esc(p)}</span></div>`).join('')}</div>`}
function cards(items){return `<div class="project-grid">${items.map((x,i)=>`<article><span class="num">${String(i+1).padStart(2,'0')}</span><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p></article>`).join('')}</div>`}
function home(){return `<section class="hero home-hero"><div class="hero-copy"><p class="eyebrow">MATHEMATICS × DATA × HEALTHIER SOCIETIES</p><h1>The patterns<br>behind <em>public<br>health.</em></h1><p class="lead">${esc(D.intro)}</p><div class="actions"><a class="text-link" href="/research" data-link>Explore my research <span aria-hidden="true">↗</span></a><a class="text-link muted-link" href="/about" data-link>About me <span aria-hidden="true">↗</span></a>${cvLink()}</div>${profileLinks()}</div><div class="hero-visual">${art()}<ul class="keywords"><li>MODELS</li><li>DATA</li><li>CONTROL</li><li>PREDICTION</li><li>HEALTH</li></ul></div></section>
<section class="section research-intro" id="research"><div class="section-head"><p class="eyebrow">RESEARCH</p><h2>Modeling. Learning.<br>Healthier Futures.</h2></div><div><p class="body-copy">${esc(D.pages['/'].intro)}</p></div>${areaList()}<a class="text-link section-link" href="/research" data-link>Explore all research <span aria-hidden="true">↗</span></a></section>
<section class="section publications-section"><div class="publication-art">${art('globe')}<p class="equation">I(t) = ∫ β(s)S(s)I(s) ds</p></div><div><p class="eyebrow">SELECTED PUBLICATIONS</p><h2>Recent work.</h2>${pubs(false,3)}<a class="text-link" href="/research#publications" data-link>View selected publications <span aria-hidden="true">↗</span></a></div></section>
<section class="section teaching-section"><div><p class="eyebrow">TEACHING</p><h2>Mathematics for<br>Real-World Impact.</h2><p class="body-copy">I teach courses that build mathematical thinking, computational skills, and real-world problem solving through steady practice and feedback.</p><a class="text-link" href="/teaching" data-link>Explore teaching <span aria-hidden="true">↗</span></a></div>${courses(4)}</section>
<section class="section lab-section"><div><p class="eyebrow">MOSAIF LAB</p><h2>MOSAIF Lab</h2><p class="body-copy">Mathematical Modeling, Optimization, Statistics, and AI for Health. A research group focused on public health and biomedical applications.</p><a class="text-link" href="/mosaif-lab" data-link>Explore MOSAIF Lab <span aria-hidden="true">↗</span></a></div>${pillarList()}</section>
<section class="section engagement">${[['Awards','Selected grants, fellowships, and research support.','/awards','View awards'],['Service & Outreach','Committees, editorial roles, and conference leadership.','/service-outreach','Learn more'],['Mentoring','Undergraduate and graduate research mentoring.','/mentoring','Mentoring']].map((x,i)=>`<a href="${x[2]}" data-link class="engagement-card"><span class="line-icon" aria-hidden="true">${['♜','⌘','◇'][i]}</span><h3>${x[0]}</h3><p>${x[1]}</p><span class="text-link">${x[3]} ↗</span></a>`).join('')}<a class="event-strip" href="/conferences-workshops" data-link><span class="line-icon" aria-hidden="true">▦</span><b>Conferences & Workshops</b><span>Selected talks, seminars, and organised sessions.</span><i>See events ↗</i></a></section>
<section class="section contact"><div><p class="eyebrow">GET IN TOUCH</p><h2>Let’s Work Together.</h2><p class="body-copy">I am always happy to discuss research, teaching, mentoring, and opportunities for collaboration.</p>${profileLinks()}</div><div class="contact-detail"><span class="line-icon" aria-hidden="true">✉</span><div>Email<br><a href="mailto:${D.email}">${D.email}</a><small>${D.department}<br>${D.university}<br>${D.location}, USA</small></div></div></section>`}
function subheading(label,title){return `<div class="section-heading"><p class="eyebrow">${label}</p><h2>${title}</h2></div>`}
function pageBody(path){switch(path){
case '/about':return `<section class="section about-grid"><div><p class="eyebrow">A BIT ABOUT ME</p><h2>Background and Research Interests.</h2><p class="body-copy">${esc(D.bio)}</p>${profileLinks()}<p class="cv-action">${cvLink('Download my CV (PDF)')}</p><p class="eyebrow separated">RESEARCH PHILOSOPHY</p><h3>Models that help us ask better questions.</h3><p class="body-copy">My work combines mathematical reasoning, computational tools, and health applications to study complex systems and support evidence-informed decisions.</p><a class="text-link" href="mailto:${D.email}">Discuss a collaboration ↗</a></div><div><p class="eyebrow">ACADEMIC BACKGROUND</p><h2>Appointments and Training.</h2>${timeline()}<div class="divider"></div><p class="eyebrow">SELECTED PUBLICATIONS</p>${pubs(false,3)}<a class="text-link" href="/research#publications" data-link>View selected publications ↗</a></div></section><section class="section">${subheading('Research Focus','Modeling. Learning. Healthier Futures.')}${areaList()}</section><section class="section split"><div><p class="eyebrow">TEACHING PHILOSOPHY</p><h2>Understanding through practice.</h2><p class="body-copy">Practice makes perfect. I value conceptual understanding, computational thinking, practical applications, frequent feedback, and student-centered learning.</p></div><div><p class="eyebrow">COLLABORATIONS</p><h2>Interdisciplinary by design.</h2><p class="body-copy">I collaborate across public health, biomedical science, mathematics, statistics, and data science, and I mentor students working at those interfaces.</p><a class="text-link" href="mailto:${D.email}">Get in touch ↗</a></div></section>`;
case '/research':return `<section class="section research-overview"><div><p class="eyebrow">OVERVIEW</p><h2>Mathematics meets public health.</h2><p class="body-copy">${esc(D.pages[path].intro)}</p><p class="body-copy">Computational work uses Python, MATLAB, and R, alongside statistical and mathematical software for model analysis and simulation.</p>${profileLinks()}</div><div class="mini-art">${art()}</div></section><section class="section">${subheading('RESEARCH THEMES','Questions across scales and methods.')}${areaList()}</section><section class="section">${subheading('RESEARCH DIRECTIONS','From mechanisms to decisions.')}${cards(D.projects)}<p class="note">Code and research materials are shared through <a class="text-link" href="https://github.com/WiliamsChukwu" target="_blank" rel="noopener noreferrer">GitHub ↗</a> as projects reach a form suitable for public use.</p></section><section class="section" id="publications">${subheading('SELECTED PUBLICATIONS','Search selected publications.')}${pubs(true)}</section>`;
case '/teaching':return `<section class="section"><p class="eyebrow">TEACHING PHILOSOPHY</p><h2>Practice makes perfect.</h2><p class="body-copy">I emphasise conceptual understanding, computational thinking, practical applications, and student-centered learning. Students build confidence by working problems, receiving feedback, revising their reasoning, and connecting mathematics to meaningful questions.</p></section><section class="section" id="courses">${subheading('COURSES','Learning through mathematical practice.')}${courses()}</section><section class="section split"><div><p class="eyebrow">GEORGIA SOUTHERN UNIVERSITY</p><h2>Current teaching areas.</h2><p class="body-copy">College Algebra, Elementary Statistics, Elementary Linear Algebra, Calculus II, Computational Epidemiology, and Financial Mathematics (MATH 5441).</p></div><div><p class="eyebrow">DEPAUL UNIVERSITY</p><h2>Previous teaching.</h2><p class="body-copy">Discrete Mathematics / Graph Theory and Quantitative Reasoning.</p></div><div><p class="eyebrow">WAKE FOREST UNIVERSITY</p><h2>Visiting Assistant Professor of Mathematics, 2022–2024.</h2><p class="body-copy">Calculus with Analytical Geometry I (MTH 111), Linear Algebra (MTH 121), Ordinary Differential Equations (MTH 251), Individual Study (MTH 381), and Problem-Solving Seminar (MTH 165).</p></div></section>`;
case '/service-outreach':return `<section class="section"><p class="eyebrow">SERVICE & OUTREACH</p><h2>Contributing to a wider community.</h2><p class="body-copy">My service spans departmental committees, editorial responsibilities, conference organisation, mentoring, and interdisciplinary research leadership.</p></section><section class="section">${cards(D.service)}</section>`;
case '/awards':return `<section class="section"><p class="eyebrow">GRANTS, FELLOWSHIPS & SUPPORT</p><h2>Selected research support.</h2><p class="body-copy">Awards and fellowships supporting student research, scholarly travel, publication, and international collaboration.</p></section><section class="section event-list">${D.awards.map((x,i)=>`<article><time>${esc(x[0])}</time><div><h3>${esc(x[1])}</h3><p>${esc(x[2])}</p></div><span class="num">${String(i+1).padStart(2,'0')}</span></article>`).join('')}</section>`;
case '/mentoring':return `<section class="section"><p class="eyebrow">MENTORING</p><h2>Developing independent researchers.</h2><p class="body-copy">My mentoring philosophy centers on mathematical thinking, computational confidence, careful communication, and the ability to work across disciplines.</p></section><section class="section">${cards(D.mentoring)}</section><section class="section contact"><div><p class="eyebrow">RESEARCH OPPORTUNITIES</p><h2>Interested in working with me?</h2><p class="body-copy">Students and researchers interested in mathematics, health, and computation are welcome to get in touch.</p></div><a class="text-link" href="mailto:${D.email}">${D.email} ↗</a></section>`;
case '/conferences-workshops':{const years=[...new Set(D.events.map(e=>e.year))];return `<section class="section"><p class="eyebrow">CONFERENCES & WORKSHOPS</p><h2>Connecting Ideas. Advancing Science.</h2><p class="body-copy">Selected invited talks, seminars, conference presentations, and sessions I have organised.</p><label class="filter-label">Filter by year <select id="event-year"><option value="">All years</option>${years.map(y=>`<option>${y}</option>`).join('')}</select></label></section><section class="section event-list">${D.events.map((e,i)=>`<article data-year="${e.year}"><time>${esc(e.date)}</time><div><p class="event-type">${esc(e.type)}</p><h3>${esc(e.title)}</h3><p>${esc(e.venue)}</p></div><span class="num">${String(i+1).padStart(2,'0')}</span></article>`).join('')}</section>`}
case '/downloads':return `<section class="section"><p class="eyebrow">CURRICULUM VITAE</p><h2>Download my CV.</h2><div class="download-card"><span class="line-icon" aria-hidden="true">↓</span><div><h3>${esc(D.name)} — ${esc(D.cv.label)}</h3><p>${esc(D.cv.description)}</p><p class="download-meta">${esc(D.cv.format)} · Updated ${esc(D.cv.updated)}</p><a class="download-button" href="${D.cv.file}" download="${D.cv.filename}">Download CV <span aria-hidden="true">↓</span></a></div></div></section><section class="section"><p class="eyebrow">ACADEMIC PROFILES</p><h2>Publications, identifiers, and code.</h2><p class="body-copy">Selected publications are listed on the research page. Full publication records, researcher identifiers, and selected research code are available through these profiles.</p>${profileLinks()}<p class="note"><a class="text-link" href="/research#publications" data-link>View selected publications ↗</a></p></section>`;
case '/mosaif-lab':return `<section class="section lab-hero"><div><p class="eyebrow">ABOUT THE LAB</p><h2>MOSAIF Lab</h2><p class="body-copy">Mathematical Modeling, Optimization, Statistics, and AI for Health. An interdisciplinary research group focused on public health and biomedical applications.</p><a class="text-link" href="mailto:${D.email}">Contact the lab ↗</a></div><div class="mini-art">${art()}</div></section><section class="section">${subheading('RESEARCH PILLARS','From mathematical foundations to health applications.')}${pillarList()}<div class="areas compact-areas">${D.research.slice(0,4).map((a,i)=>`<article class="area"><span class="num">0${i+1}</span><span><b>${esc(a[0])}</b><small>${esc(a[1])}</small></span></article>`).join('')}</div></section><section class="section">${subheading('LAB FOCUS','Rigorous methods, health questions.')}${cards(D.projects.slice(0,3).concat([['Join the lab','Prospective students, researchers, and collaborators interested in mathematical modelling, statistics, optimisation, or AI for health are welcome to inquire by email.'],['Publications','Selected lab-related publications are listed on the research page, with full citations available to copy.'],['Code and materials','Selected code and research materials are shared through GitHub as projects reach a form suitable for public use.']]))}<p class="note"><a class="text-link" href="/research#publications" data-link>View selected publications ↗</a> &nbsp; <a class="text-link" href="https://github.com/WiliamsChukwu" target="_blank" rel="noopener noreferrer">GitHub ↗</a></p></section>`;
default:return home()}}
function pageHero(path){
 const p=D.pages[path];
 const title=esc(p.title).replace(esc(p.accent),'<em>'+esc(p.accent)+'</em>');
 let visual;
 if(path==='/about') visual=art('portrait');
 else if(path==='/research'||path==='/mosaif-lab') visual=art();
 else {const eq=path==='/teaching'?'∑ xᵢ²':path==='/awards'?'∫':'∂u/∂t';visual='<div class="hero-mark"><span class="hero-equation" aria-hidden="true">'+eq+'</span><svg viewBox="0 0 400 280" aria-hidden="true"><path d="M0 210C65 140 86 240 145 145S244 214 290 95s70-30 110-65M0 250C65 180 86 280 145 185s99 69 145-50 70-30 110-65"/></svg></div>'}
 const reach=path==='/about'?'<a class="text-link" href="mailto:'+D.email+'">Get in touch ↗</a>':'';
 return '<section class="page-hero '+(path==='/about'?'about-hero':'')+'"><div><p class="eyebrow">'+p.label+'</p><h1>'+title+'</h1><p class="lead">'+esc(p.intro)+'</p>'+reach+'</div>'+visual+'</section>'+pageBody(path);
}
function contactBlock(path){
 return '<section class="section contact footer-contact"><div><p class="eyebrow">GET IN TOUCH</p><h2>Let’s Work Together.</h2><p class="body-copy">Research, teaching, mentoring, and collaboration inquiries are welcome.</p>'+profileLinks()+'</div><div class="contact-detail"><span class="line-icon" aria-hidden="true">✉</span><div>Email<br><a href="mailto:'+D.email+'">'+D.email+'</a><small>'+D.department+'<br>'+D.university+'<br>'+D.location+', USA</small></div></div></section>';
}
function notFound(){
 return `<section class="page-hero not-found"><div><p class="eyebrow">PAGE NOT FOUND</p><h1>That page<br><em>isn’t here.</em></h1><p class="lead">The link may have changed. Return home or explore the research page.</p><div class="actions"><a class="text-link" href="/" data-link>Return home <span aria-hidden="true">↗</span></a><a class="text-link muted-link" href="/research" data-link>Explore research <span aria-hidden="true">↗</span></a></div></div><div class="hero-mark"><span class="hero-equation" aria-hidden="true">404</span></div></section>`;
}
function setMeta(name,content,attr='name'){const el=document.querySelector(`meta[${attr}="${name}"]`);if(el)el.content=content}
function render(){
 const path=route(), p=path?D.pages[path]:null;
 const pageNames={'/about':'About','/research':'Research','/teaching':'Teaching','/service-outreach':'Service & Outreach','/awards':'Awards & Research Support','/mentoring':'Mentoring','/conferences-workshops':'Conferences & Workshops','/mosaif-lab':'MOSAIF Lab','/downloads':'Download CV'}; const title=!path?'Page not found | Chidozie Williams Chukwu, PhD':path==='/'?'Chidozie Williams Chukwu, PhD | Mathematics, AI and Public Health':(pageNames[path]||p.title)+' | Chidozie Williams Chukwu, PhD';
 const description=p?p.intro:'The requested page could not be found on the academic website of Chidozie Williams Chukwu, PhD.';
 const canonicalUrl=DOMAIN+(path||location.pathname);
 document.title=title;
 setMeta('description',description);
 setMeta('og:title',title,'property');
 setMeta('og:description',description,'property');
 setMeta('og:url',canonicalUrl,'property');
 setMeta('twitter:title',title);
 setMeta('twitter:description',description);
 const canonical=document.querySelector('link[rel="canonical"]');if(canonical)canonical.href=canonicalUrl;
 const theme=document.documentElement.dataset.theme||'signature';
 const header='<header class="site-header"><a href="/" data-link class="brand" aria-label="Chidozie Williams Chukwu, PhD — home"><strong>'+D.name+'</strong><span>'+D.title.toUpperCase()+'<br>'+D.department.toUpperCase()+'<br>'+D.university.toUpperCase()+' | '+D.location.toUpperCase()+'</span></a><button class="menu-toggle" type="button" aria-label="Open navigation" aria-controls="site-nav" aria-expanded="false">☰</button><nav class="nav" id="site-nav" aria-label="Primary">'+nav(path)+'</nav><div class="theme-switch" role="group" aria-label="Appearance">'+[['white','White appearance','☼'],['dark','Dark appearance','☾'],['signature','Signature color appearance','◒']].map(([v,label,icon])=>`<button type="button" data-theme-set="${v}" aria-label="${label}" aria-pressed="${theme===v}" title="${label.replace(' appearance','')}"><span aria-hidden="true">${icon}</span></button>`).join('')+'</div></header>';
 const content=!path?notFound():path==='/'?home():pageHero(path);
 const contact=path&&path!=='/'&&path!=='/mentoring'?contactBlock(path):'';
 const footer='<footer class="footer"><div class="footer-brand"><strong>'+D.name+'</strong><small>'+D.title.toUpperCase()+'<br>'+D.department+'<br>'+D.university+' | '+D.location+'</small></div><nav aria-label="Footer">'+nav(path)+'</nav><div class="footer-tag"><span aria-hidden="true">〰</span><i>Mathematics for<br>Healthier Societies.</i></div><div class="copyright">© '+new Date().getFullYear()+' '+D.name+'. <a href="#top" class="back-top">Back to top ↑</a></div></footer>';
 $('#app').innerHTML=header+'<main id="main">'+content+contact+'</main>'+footer;
 bind();
 if(location.hash){
   const target=document.querySelector(location.hash);
   if(target)requestAnimationFrame(()=>target.scrollIntoView({behavior:'smooth',block:'start'}));
 }
}
function bind(){
 document.querySelectorAll('[data-link]').forEach(a=>a.addEventListener('click',e=>{
   const u=new URL(a.href,location.href);
   if(u.origin!==location.origin)return;
   e.preventDefault();
   history.pushState({},'',u.pathname+u.hash);
   render();
   if(!u.hash)window.scrollTo(0,0);
 }));
 document.querySelectorAll('[data-theme-set]').forEach(b=>b.addEventListener('click',()=>{
   document.documentElement.dataset.theme=b.dataset.themeSet;
   document.querySelectorAll('[data-theme-set]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
   try{localStorage.setItem('cw-theme',b.dataset.themeSet)}catch(e){}
 }));
 const toggle=$('.menu-toggle');
 toggle?.addEventListener('click',()=>{
   const open=toggle.getAttribute('aria-expanded')==='true';
   toggle.setAttribute('aria-expanded',String(!open));
   toggle.setAttribute('aria-label',open?'Open navigation':'Close navigation');
   $('.nav').classList.toggle('open',!open);
 });
 document.querySelectorAll('.abstract-toggle').forEach(b=>b.addEventListener('click',()=>{
   const details=b.closest('.publication')?.querySelector('.abstract');
   if(!details)return;
   const show=details.hidden;
   details.hidden=!show;
   b.setAttribute('aria-expanded',String(show));
   b.innerHTML=(show?'Hide details':'Details')+' <span aria-hidden="true">'+(show?'−':'＋')+'</span>';
 }));
 document.querySelectorAll('.copy-reference').forEach(b=>b.addEventListener('click',async()=>{
   const value=b.dataset.reference, original=b.textContent;
   try{await navigator.clipboard.writeText(value)}
   catch(e){const input=document.createElement('textarea');input.value=value;document.body.append(input);input.select();document.execCommand('copy');input.remove()}
   const status=$('.copy-status');if(status)status.textContent='Citation copied.';
   b.textContent='Copied';setTimeout(()=>b.textContent=original,1600);
 }));
 const s=$('#pub-search'),y=$('#pub-year'),t=$('#pub-type'),ar=$('#pub-area');
 function filter(){
   let visible=0;
   document.querySelectorAll('.publication').forEach(x=>{
     const hide=!!((s?.value&&!x.dataset.search.includes(s.value.toLowerCase()))||(y?.value&&x.dataset.year!==y.value)||(t?.value&&x.dataset.type!==t.value)||(ar?.value&&x.dataset.area!==ar.value));
     x.hidden=hide;if(!hide)visible++;
   });
   const empty=$('.pub-empty');if(empty)empty.hidden=visible!==0;
 }
 [s,y,t,ar].forEach(el=>el?.addEventListener(el===s?'input':'change',filter));
 const ey=$('#event-year');
 ey?.addEventListener('change',()=>document.querySelectorAll('.event-list article[data-year]').forEach(a=>a.hidden=!!ey.value&&a.dataset.year!==ey.value));
}
addEventListener('popstate',render);
render();
})();
