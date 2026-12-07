const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// Met en évidence tout "[À compléter]"
const t=s=>esc(s).replace(/\[À compléter\]/g,'<span class="todo">[À compléter]</span>');
const isTodo=s=>!s||String(s).includes('[À compléter]');
const tag=s=>`<span class="tag ${esc(s)}">${esc(s)}</span>`;
const sec=(id,n,title,body,cls='')=>`<section id="${id}" class="rv ${cls}"><div class="in"><h2 data-n="${n}">${title}</h2>${body}</div></section>`;

Promise.resolve(window.PORTFOLIO).then(d=>{
 const m=d.meta,c=d.contact;
 const nav=[['accueil','Accueil'],['apropos','À propos'],['profil','Double profil'],['competences','Compétences'],['parcours','Parcours'],['experiences','Expériences'],['projets','Projets'],['travaux','Travaux'],['outils','Outils'],['contact','Contact']];
 $('#brand').textContent=m.name;
 $('#menu').innerHTML=nav.map(([i,l])=>`<a href="#${i}">${l}</a>`).join('');
 $('#foot').textContent=`© ${new Date().getFullYear()} ${m.name} · Dakar`;
 document.title=`${m.name} — Portfolio RH & Développement web`;

 const hero=`<section id="accueil" class="hero"><div class="in hero-grid"><div class="hero-text"><p class="eyebrow">${t(d.hero.eyebrow)}</p>
  <h1>${t(d.hero.tagline).replace('capital humain','<em>capital humain</em>')}</h1><p class="sub">${t(d.hero.sub)}</p>
  <div class="btns"><a class="btn fill" href="#experiences">Mon parcours</a><a class="btn" href="${esc(m.cvUrl)}" download>Télécharger mon CV (PDF)</a></div></div>
  ${d.hero.photo?`<div class="hero-photo"><img src="${esc(d.hero.photo)}" alt="Photo de ${esc(m.name)}"></div>`:''}</div></section>`;

 const about=sec('apropos','01','À propos',`<div class="about">${d.about.map(p=>`<p>${t(p)}</p>`).join('')}</div>`);

 const dual=sec('profil','02','Mon double profil',`<p class="about" style="max-width:62ch;margin-bottom:2rem;font-size:1.1rem">${t(d.dual.intro)}</p>
  <div class="grid">${d.dual.columns.map(k=>`<div class="card"><h3>${t(k.title)}</h3><ul>${k.items.map(i=>`<li>${t(i)}</li>`).join('')}</ul></div>`).join('')}</div>
  <p class="bridge">${t(d.dual.bridge)}</p>`,'dark');

 const skills=sec('competences','03','Compétences',`<p class="note">${t(d.skillsNote)}</p>
  <div class="grid">${d.skills.map(g=>`<div class="card"><h3>${t(g.group)}</h3><div class="chips">${g.items.map(i=>`<span class="chip">${t(i)}</span>`).join('')}</div></div>`).join('')}</div>`);

 const edu=sec('parcours','04','Parcours académique',`<div class="tl">${d.education.map(e=>`<div class="item"><p class="per">${t(e.period)}</p><h3>${t(e.title)}</h3><p class="org">${t(e.place)}</p>${e.note?`<p>${t(e.note)}</p>`:''}</div>`).join('')}</div>`);

 const exp=sec('experiences','05','Expériences',`<div class="tl">${d.experiences.map(e=>`<div class="item"><p class="per">${t(e.period)}</p><h3>${t(e.role)}</h3><p class="org">${t(e.org)}</p>
  <ul class="tasks">${e.items.map(i=>`<li>${tag(i.status)}<span>${t(i.text)}</span></li>`).join('')}</ul></div>`).join('')}</div>
  <div class="legend">${d.statusLegend.map(tag).join('')}</div>`,'dark');

 const proj=sec('projets','06','Projets',`<div class="grid">${d.projects.map(p=>`<article class="card"><p>${tag(p.status)}</p><h3 style="margin-top:.9rem">${t(p.title)}</h3><p style="margin:.8rem 0">${t(p.role)}</p>
  <div class="chips">${p.stack.map(s=>`<span class="chip">${t(s)}</span>`).join('')}</div>${p.link?`<p style="margin-top:1rem"><a href="${esc(p.link)}" target="_blank" rel="noopener">Voir le projet →</a></p>`:''}</article>`).join('')}</div>`);

 const works=sec('travaux','07','Travaux',`<div class="grid gallery">${d.works.map(w=>`<div class="card"><div class="ph" ${w.image?`style="background-image:url('${esc(w.image)}')"`:''}></div><h3>${t(w.title)}</h3><p class="org">${t(w.type)}</p>${w.link?`<a href="${esc(w.link)}" target="_blank" rel="noopener">Consulter →</a>`:''}</div>`).join('')}</div>`);

 const tools=sec('outils','08','Outils',`<div class="chips">${d.tools.map(i=>`<span class="chip">${t(i)}</span>`).join('')}</div>`);

 const links=c.links.filter(l=>l.url).map(l=>`<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join('');
 const contact=sec('contact','09','Contact',`<div class="contact-grid"><div><p class="about" style="font-size:1.1rem;margin-bottom:1.5rem">${t(c.intro)}</p>
  <ul style="list-style:none;padding:0;line-height:2"><li>${t(c.email)}</li><li>${t(c.phone)}</li><li>${t(c.location)}</li>${links}</ul></div>
  <form id="form"><input name="name" placeholder="Votre nom" required><input name="email" type="email" placeholder="Votre e-mail" required>
  <textarea name="message" rows="5" placeholder="Votre message" required></textarea><button class="btn fill" style="color:var(--navy)">Envoyer</button><p id="fmsg" role="status"></p></form></div>`,'dark');

 $('#app').innerHTML=hero+about+dual+skills+edu+exp+proj+works+tools+contact;

 // Formulaire : Formspree/Netlify si configuré, sinon ouverture du client mail
 $('#form').addEventListener('submit',async e=>{
  e.preventDefault();const f=new FormData(e.target),msg=$('#fmsg');
  if(!isTodo(m.formEndpoint)){
   try{const r=await fetch(m.formEndpoint,{method:'POST',body:f,headers:{Accept:'application/json'}});
    msg.textContent=r.ok?'Merci, votre message a bien été envoyé.':'Échec de l\'envoi, réessayez.';if(r.ok)e.target.reset();}
   catch{msg.textContent='Erreur réseau, réessayez.';}
  }else if(!isTodo(c.email)){
   location.href=`mailto:${c.email}?subject=${encodeURIComponent('Contact portfolio — '+f.get('name'))}&body=${encodeURIComponent(f.get('message')+'\n\n'+f.get('email'))}`;
  }else msg.textContent='Formulaire à configurer : renseignez formEndpoint ou email dans data.js.';
 });

 // Menu mobile + apparition douce
 const b=$('#burger'),mn=$('#menu');
 b.onclick=()=>b.setAttribute('aria-expanded',mn.classList.toggle('open'));
 mn.onclick=()=>{mn.classList.remove('open');b.setAttribute('aria-expanded',false)};
 const io=new IntersectionObserver(es=>es.forEach(x=>x.isIntersecting&&(x.target.classList.add('on'),io.unobserve(x.target))),{threshold:.1});
 document.querySelectorAll('.rv').forEach(x=>io.observe(x));
}).catch(e=>{console.error(e);$('#app').innerHTML='<p class="loading" style="padding:8rem 2rem">Impossible de charger data.js : vérifiez qu’il est dans le même dossier que index.html et qu’il ne contient pas d’erreur de syntaxe.</p>'});