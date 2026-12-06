(function(){
const LANGS=['kk','ru','en'],$=(s)=>document.querySelector(s);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const path=(o,p)=>p.split('.').reduce((a,k)=>a&&a[k],o);
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
function initial(){const q=new URLSearchParams(location.search).get('lang');
 return [q,store.get('lang'),(navigator.language||'').slice(0,2)].find(x=>LANGS.includes(x))||'ru'}
function fill(id,items,make){const box=$(id);box.replaceChildren(...items.map(make))}
function render(lang){
 const c=CONTENT[lang];
 document.documentElement.lang=lang;document.title=c.meta.title;
 $('meta[name=description]').setAttribute('content',c.meta.desc);
 document.querySelectorAll('[data-i18n]').forEach(n=>{n.textContent=path(c,n.dataset.i18n)||''});
 document.querySelectorAll('[data-i18n-alt]').forEach(n=>{n.alt=path(c,n.dataset.i18nAlt)||''});
 fill('#nav',Object.keys(c.nav),k=>{const a=el('a',null,c.nav[k]);a.href='#'+k;return a});
 fill('#edu',c.edu.items,i=>{const li=el('li','reveal');li.append(el('span','when',i.when),el('h3',null,i.title),el('p',null,i.text));return li});
 fill('#subj',c.subj.items,s=>el('li','reveal',s));
 fill('#proj',c.proj.items,p=>{const a=el('article','card reveal');a.append(el('h3',null,p.t),el('p',null,p.d));
  if(p.link){const l=el('a',null,'↗');l.href=p.link;l.rel='noopener';l.target='_blank';l.setAttribute('aria-label',p.t);a.append(l)}return a});
 fill('#hob',c.int.hobbies,s=>el('li','reveal',s));
 fill('#ach',c.int.ach,s=>el('li','reveal',s));
 fill('#plans-list',c.plans.items,p=>{const a=el('article','card reveal');a.append(el('h3',null,p.t),el('p',null,p.d));return a});
 fill('#links',c.contact.links,l=>{const li=el('li');const a=el('a',null,l.n);a.href=l.u;a.rel='noopener';li.append(a);return li});
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
 store.set('lang',lang);history.replaceState(null,'','?lang='+lang+location.hash);
 observe();spy();
}
let io;function observe(){
 io&&io.disconnect();
 const els=document.querySelectorAll('.reveal');
 if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
 io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
 els.forEach(e=>io.observe(e));
}
let so;function spy(){
 so&&so.disconnect();if(!('IntersectionObserver' in window))return;
 so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}}),{rootMargin:'-45% 0px -50% 0px'});
 document.querySelectorAll('main section').forEach(s=>so.observe(s));
}
const ph=$('.portrait');if(ph){ph.addEventListener('error',()=>ph.remove())}
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>render(b.dataset.lang)));
const root=document.documentElement,tb=$('#theme');
const savedTheme=store.get('theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');
root.dataset.theme=savedTheme;
tb.addEventListener('click',()=>{const t=root.dataset.theme==='light'?'dark':'light';root.dataset.theme=t;store.set('theme',t)});
render(initial());
})();
