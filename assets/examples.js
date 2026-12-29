(()=>{
 const group=document.querySelector('.case-filter');
 if(!group)return;
 const filters=[...group.querySelectorAll('button')],cards=[...document.querySelectorAll('[data-area]')];
 const count=document.querySelector('#case-count');
 for(const button of filters)button.onclick=()=>{
  const area=button.dataset.filter;
  for(const b of filters)b.setAttribute('aria-pressed',String(b===button));
  for(const card of cards)card.hidden=area!=='all'&&card.dataset.area!==area;
  count.textContent=cards.filter(card=>!card.hidden).length+' examples shown';
 };
 group.hidden=false;
})();
