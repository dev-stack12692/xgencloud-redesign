'use strict';
const C=window.ORVIX_CATALOG;
const sources={
  "lol": "https://rdap.centralnic.com/lol/",
  "xyz": "https://rdap.centralnic.com/xyz/",
  "shop": "https://rdap.gmoregistry.net/rdap/",
  "live": "https://rdap.identitydigital.services/rdap/",
  "in": "https://rdap.nixiregistry.in/rdap/",
  "org": "https://rdap.publicinterestregistry.org/rdap/",
  "fun": "https://rdap.radix.host/rdap/",
  "online": "https://rdap.radix.host/rdap/",
  "site": "https://rdap.radix.host/rdap/",
  "store": "https://rdap.radix.host/rdap/",
  "cloud": "https://rdap.registry.cloud/rdap/",
  "net": "https://rdap.verisign.com/net/v1/",
  "io": "https://rdap.identitydigital.services/rdap/"
};
const by=id=>document.getElementById(id);
const node=(tag,text,cls)=>{const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el;};
const format=new Intl.NumberFormat('en-IN');
const money=n=>'₹'+format.format(n);
const serviceGrid=by('services'), tabs=by('planTabs'), panel=by('planPanel'), dialog=by('planDialog');
const discord=typeof C.discord==='string'&&/^https:\/\/discord\.gg\/[a-zA-Z0-9]+$/.test(C.discord)?C.discord:null;
const orderLink=(text='Open a ticket on Discord')=>{const el=node('a',text+' ↗','button primary');el.href=discord;el.target='_blank';el.rel='noopener noreferrer';return el;};
if(discord){by('ticketLink').href=discord;by('ticketLink').target='_blank';by('ticketLink').rel='noopener noreferrer';by('closingLink').replaceWith(orderLink());}
function specs(service,plan){const dl=node('dl',undefined,'specs');service.specs.forEach((label,i)=>{const row=node('div');row.append(node('dt',label),node('dd',plan[i+2]));dl.append(row);});return dl;}
function price(service,plan){const p=node('p',money(plan[1]),'price');if(service.period)p.append(node('small','/'+service.period));return p;}
function showPlan(service,plan){by('dialogService').textContent=service.title+(service.sample?' / SAMPLE':'');by('dialogHeading').textContent=plan[0];const content=by('dialogBody');content.replaceChildren(price(service,plan),specs(service,plan));if(service.sample){content.append(node('p','Sample pricing and specs. This plan is not open for orders.'));}else if(discord){content.append(node('p','Send the plan name in an OrvixFlex ticket to confirm availability and billing.'),orderLink());}else{content.append(node('p','Open a ticket on Discord. The invite has not been added to this preview.'));}dialog.showModal();}
dialog.querySelector('button').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
function select(service,focus){for(const tab of tabs.children){const active=tab.id==='tab-'+service.id;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;if(active&&focus)tab.focus();}panel.id='planPanel';panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby','tab-'+service.id);panel.tabIndex=0;const grid=node('div',undefined,'planGrid');service.plans.forEach((plan,i)=>{const card=node('article',undefined,'plan');const button=node('button','View plan ↗','button');button.type='button';button.setAttribute('aria-label','View '+plan[0]+' plan');button.addEventListener('click',()=>showPlan(service,plan));card.append(node('span',String(i+1).padStart(2,'0')+(service.sample?' / SAMPLE':' / PLAN'),'planNum'),node('h3',plan[0]),price(service,plan),specs(service,plan),button);grid.append(card);});panel.replaceChildren(node('p',service.description+(service.sample?' Sample pricing and specs; ordering is not open.':''),'intro'),grid);}
C.services.forEach((service,i)=>{const tab=node('button',service.title);tab.type='button';tab.id='tab-'+service.id;tab.setAttribute('role','tab');tab.setAttribute('aria-controls','planPanel');tab.addEventListener('click',()=>select(service,false));tab.addEventListener('keydown',e=>{const map={ArrowLeft:(i-1+C.services.length)%C.services.length,ArrowRight:(i+1)%C.services.length,Home:0,End:C.services.length-1};if(Object.hasOwn(map,e.key)){e.preventDefault();select(C.services[map[e.key]],true);}});tabs.append(tab);
const card=node('a',undefined,'serviceCard reveal');card.href='#plans';card.addEventListener('click',()=>select(service,false));const image=node('span',undefined,'serviceImage');image.setAttribute('aria-hidden','true');const art=by('art-'+(service.art||service.id))||by('art-vps');image.append(art.content.cloneNode(true));const copy=node('span',undefined,'serviceText');const bottom=node('span',undefined,'serviceBottom');bottom.append(node('span',`${service.sample?'Sample from':'From'} ${money(Math.min(...service.plans.map(p=>p[1])))}${service.period?' /'+service.period:''}`),node('span','↗'));copy.append(node('span',service.eyebrow,'serviceTop'),node('h3',service.title),node('p',service.description),bottom);card.append(image,copy);serviceGrid.append(card);});
select(C.services[0],false);
if('IntersectionObserver' in window){const obs=new IntersectionObserver(items=>{for(const item of items)if(item.isIntersecting){item.target.classList.add('entered');obs.unobserve(item.target);}}, {threshold:.08});document.querySelectorAll('.reveal').forEach(e=>obs.observe(e));}
const list=by('domainList'), count=by('domainCount'), filter=by('tldFilter'), input=by('domainName');
let active=null,statuses=new Map(),controller=null;const labels={checking:'Checking registry…',taken:'Registered',free:'No record found',unknown:'Could not verify'};
function renderDomains(){const query=filter.value.trim().toLowerCase().replace(/^\./,'');const rows=C.domains.filter(([tld])=>(!active?.single||tld===active.single)&&tld.slice(1).includes(query));list.replaceChildren();let checking=0;
for(const [tld,amt] of rows){const li=node('li');const name=active?active.label+tld:tld;li.append(node('strong',name),node('span',money(amt)+(C.domainPeriod?' /'+C.domainPeriod:''),'amount'));
if(active){const state=statuses.get(tld)||'checking';if(state==='checking')checking++;li.append(node('span',labels[state],'status '+state));}list.append(li);}
count.textContent=!rows.length?'No matching extensions':active?`${rows.length} ${rows.length===1?'result':'results'} for ${active.label}${checking?' · Checking '+checking:''}`:`${rows.length} ${rows.length===1?'extension':'extensions'}`;}
async function registryStatus(domain,tld,outer){const abort=new AbortController();const cancel=()=>abort.abort();if(outer.aborted)return 'unknown';outer.addEventListener('abort',cancel,{once:true});const timer=setTimeout(cancel,8000);
try{const base=sources[tld.slice(1)];if(!base)return 'unknown';const r=await fetch(new URL('domain/'+encodeURIComponent(domain),base),{signal:abort.signal,credentials:'omit',referrerPolicy:'no-referrer'});const ct=r.headers.get('content-type')||'';if(!ct.includes('json'))return 'unknown';const j=await r.json();if(r.ok && j.objectClassName==='domain' && j.ldhName?.toLowerCase()===domain)return 'taken';if(r.status===404 && j.errorCode===404)return 'free';return 'unknown';}catch{return 'unknown';}finally{clearTimeout(timer);outer.removeEventListener('abort',cancel);}}
filter.addEventListener('input',renderDomains);
input.addEventListener('input',()=>{input.setCustomValidity('');if(active){controller?.abort();active=null;statuses=new Map();renderDomains();}});
by('lookup').addEventListener('submit',async ev=>{ev.preventDefault();const raw=input.value.trim().toLowerCase();const bits=raw.split('.');if(bits.length>2||!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(bits[0])||(bits.length===2&&!C.domains.some(([tld])=>tld==='.'+bits[1]))){input.setCustomValidity('Enter one name using letters, numbers or hyphens, with an optional listed extension.');input.reportValidity();return;}
controller?.abort();controller=new AbortController();const signal=controller.signal;active={label:bits[0],single:bits[1]?'.'+bits[1]:null};const thisQuery=active;statuses=new Map();filter.value='';renderDomains();const queue=C.domains.filter(([tld])=>!thisQuery.single||tld===thisQuery.single).map(([tld])=>tld);const worker=async()=>{while(queue.length&&!signal.aborted){const tld=queue.shift();const answer=await registryStatus(thisQuery.label+tld,tld,signal);if(signal.aborted)return;statuses.set(tld,answer);renderDomains();}};await Promise.all(Array.from({length:Math.min(4,queue.length)},worker));});
renderDomains();
