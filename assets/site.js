(()=>{
 const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const page=document.body.dataset.page;
 // Preserve bookmarks to the previous hash-routed site.
 const legacy={home:'index',buy:'demo',platform:'platform','attack-surface':'attack-surface',scanners:'scanners',threatleak:'threatleak','threat-intelligence':'threat-intelligence',security:'security',automation:'automation',reporting:'reporting',deployment:'deployment','web-appsec':'web-appsec',explore:'explore'};
 const redirect=()=>{const key=location.hash.slice(2).split('?')[0];if(location.hash.startsWith('#/')&&Object.hasOwn(legacy,key))location.replace(legacy[key]+'.html')};
 redirect();window.addEventListener('hashchange',redirect);
 const menu=q('.hamb'),nav=q('#nav'),dropdowns=all('.dropdown');
 function close(except=null){for(let item of dropdowns)if(item!==except)item.open=false}
 function toggle(value){menu.setAttribute('aria-expanded',String(value));nav.classList.toggle('open',value);if(!value)close()}
 menu.onclick=()=>toggle(!nav.classList.contains('open'));
 for(let d of dropdowns)d.ontoggle=()=>{if(d.open)close(d)};
 for(let item of all('a[href="'+page+'.html"]'))item.setAttribute('aria-current','page');
 document.addEventListener('click',e=>{if(!e.target.closest('.dropdown'))close();if(!e.target.closest('.nav'))toggle(false)});
 document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
 let current=dropdowns.find(d=>d.open);
 if(current){close();current.querySelector('summary').focus()}
 else if(nav.classList.contains('open')){toggle(false);menu.focus()}
 }});
 document.addEventListener('focusin',e=>{if(!e.target.closest('.nav'))toggle(false);else close(e.target.closest('.dropdown'))});
 const tabs=all('[data-switch]');
 for(let el of tabs)el.onclick=()=>{
 for(let btn of tabs){
 btn.setAttribute('aria-pressed',String(btn===el));
 q('#'+btn.getAttribute('aria-controls')).hidden=btn!==el
 }};
 if(page==='attack-surface'&&tabs.length){
  tabs[0].onclick();
  q('#evidence .tabs').hidden=false;
 }
 let form=q('#enquiry');
 if(!form)return;
 form.hidden=false;
 const interest=new URLSearchParams(location.search).get('interest');
 if([...form.elements.interest.options].some(o=>o.value===interest))form.elements.interest.value=interest;
 let msg=q('#message'),result=q('#result');
 function draft(){
 const d=new FormData(form),subject='ThreatLark enquiry · '+d.get('interest');
 const text=['Hello ThreatLark,','', 'I am interested in '+d.get('interest').toLowerCase()+'.','',
 'Name: '+d.get('name'),'Email: '+d.get('email'),'Company: '+(d.get('company')||'Unspecified'),'Assets: '+d.get('size'),'Deployment: '+d.get('hosting'),'Areas of interest: '+(d.getAll('module').join(', ')||'Please advise'),'',d.get('note')].join('\r\n');
 msg.value=text;
 return 'mailto:sales@threatlark.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(text)
 }
 form.onsubmit=e=>{e.preventDefault();location.href=draft();result.textContent='If your email app did not open, copy the enquiry and send it to sales@threatlark.com.'};
 form.oninput=()=>{msg.hidden=true;result.textContent=''};
 q('#copy').onclick=async()=>{
 if(!form.reportValidity())return;draft();
 try{await navigator.clipboard.writeText(msg.value);result.textContent='Copied. Paste into an email to sales@threatlark.com.'}catch{msg.hidden=false;msg.focus();msg.select();result.textContent='Copy the selected draft and email sales@threatlark.com.'}
 }
})();
