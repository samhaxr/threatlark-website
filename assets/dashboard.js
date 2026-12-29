(()=>{
 const q=s=>document.querySelector(s),dialog=q('#dash-view');
 if(!dialog||typeof dialog.showModal!=='function')return;
 const views={
  all:[0,0,1628,954,'The dashboard connects scan volume, severity, trends and asset coverage. All figures in this preview are fictional.'],
  severity:[342,76,1263,136,'Of 256 open findings, 12 are critical, 64 high, 128 medium and 52 low. The critical count is down by three.'],
  trend:[342,220,1263,384,'On 4 November the charts show 29 medium findings and 16 high findings. Compare the timing with the scan schedule.'],
  sources:[342,608,1263,345,'The inventory contains 150 devices. Attack Surface Management accounts for 104 of the 256 open findings.']
 };
 const zoom=q('#zoom'),area=q('.viewport'),frame=q('.viewport-frame'),img=frame.querySelector('img'),tabs=[...dialog.querySelectorAll('[data-panel]')];
 let selected='all',magnify=false;
 function layout(){
 const [x,y,w,h,caption]=views[selected];
 frame.style.width=magnify?Math.max(w,area.clientWidth*1.45)+'px':'100%';
 frame.style.aspectRatio=w+'/'+h;
 img.style.width=(1628/w*100)+'%';
 img.style.transform='translate('+(-100*x/1628)+'%,'+(-100*y/954)+'%)';
 img.alt=caption;
 q('#view-desc').textContent=caption;
 tabs.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.panel===selected)));
 zoom.textContent=magnify?'Fit image':'Zoom in';
 zoom.setAttribute('aria-pressed',String(magnify));
 area.scrollLeft=area.scrollTop=0
 }
 function show(key){selected=key;magnify=false;layout()}
 for(let trigger of document.querySelectorAll('[data-view]'))trigger.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();dialog.showModal();show(trigger.dataset.view);
 };
 for(let btn of tabs)btn.onclick=()=>show(btn.dataset.panel);
 zoom.onclick=()=>{magnify=!magnify;layout()};
 q('#dismiss').onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
})();
