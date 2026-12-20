'use strict';
const $ = (selector, scope=document) => scope.querySelector(selector);
const all = (selector, scope=document) => [...scope.querySelectorAll(selector)];
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);
const icon = id => '<svg class="ico" aria-hidden="true"><use href="#'+id+'"/></svg>';
function safeURL(input) {
  if (!input) return '';
  try {
    const url = new URL(input);
    return url.protocol === 'https:' && !url.password && !url.username ? url.href : '';
  } catch { return ''; }
}
let dark = false;
try { dark = localStorage.getItem('portfolio-theme') === 'dark'; } catch {}
function theme() {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('#theme').setAttribute('aria-label','Switch to '+(dark ? 'light' : 'dark')+' theme');
  $('#theme').innerHTML = icon(dark ? 'sun' : 'moon');
}
theme();
$('#theme').onclick = () => {
  dark = !dark;
  theme();
  try { localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light'); } catch {}
};
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
function animate() {
  const svg = $('.blueprint');
  if (paused) svg.pauseAnimations?.(); else svg.unpauseAnimations?.();
  svg.classList.toggle('paused',paused);
  $('#motion').textContent = paused ? '▷' : 'Ⅱ';
  $('#motion').setAttribute('aria-label', (paused?'Resume':'Pause')+' diagram motion');
}
animate();
$('#motion').onclick = () => { paused=!paused; animate(); };

// Each original illustration is decorative. Labels and results are available as text too.
const posters = {
 payflow: ['#e4e7ff', `
  <g transform="rotate(-11 149 90)">
    <rect x="84" y="33" width="152" height="99" rx="14" fill="#7d87df"/>
    <rect x="80" y="27" width="152" height="99" rx="14" fill="#f9faff"/>
    <path d="M81 51H231V66H81Z" fill="#6258dc"/>
    <rect x="97" y="79" width="29" height="20" rx="4" fill="#ffd47a"/>
    <path d="M98 89H125M112 80V98M98 109H157" stroke-width="3"/>
  </g>
  <circle cx="233" cy="101" r="41" fill="#4b42ba"/><circle cx="230" cy="96" r="41" fill="#8481ff"/>
  <circle cx="230" cy="96" r="32" fill="#6561ed" stroke="#ccccff"/>
  <path d="M218 80H244M218 88H244M219 80C241 80 241 99 219 99L237 114" stroke="white" stroke-width="4"/>
  <path d="M262 51L270 41L274 29L281 42L295 47L281 52L275 65L270 53Z" fill="#ffe992"/>`],
 fleetpulse: ['#d4f4ec', `
  <path d="M36 125L96 86L143 103L203 48L269 74L320 39M22 69L78 112L139 131L301 44M52 35L109 54L160 25M191 145L272 110L313 125" stroke="#99daca" stroke-width="8"/>
  <path d="M51 134Q101 147 177 122T282 69" stroke="#267469" stroke-dasharray="5 7" stroke-width="3"/>
  <g transform="translate(4 0)"><rect x="80" y="55" width="111" height="68" rx="7" fill="#f7fffe"/>
  <path d="M191 75H222L244 102V123H191Z" fill="#58d3b1"/><path d="M206 82H220L237 102H206Z" fill="#cbf3ff"/>
  <path d="M82 113H191" stroke="#3ecba8" stroke-width="6"/>
  <path d="M135 67V100M121 75L149 92M121 92L149 75M130 69L135 74L140 69M130 97L135 92L140 97" stroke="#259782" stroke-width="3"/>
  <circle cx="111" cy="124" r="13" fill="#285264"/><circle cx="111" cy="124" r="5" fill="white"/><circle cx="217" cy="124" r="13" fill="#285264"/><circle cx="217" cy="124" r="5" fill="white"/></g>
  <path d="M279 81C269 67 256 57 256 44A23 23 0 0 1 302 44C302 57 288 69 279 81Z" fill="#22c997"/><circle cx="279" cy="44" r="8" fill="#f5fffc"/>`],
 retail: ['#ffecd5', `
  <path d="M63 114L150 67L259 120L170 165Z" fill="#f4c698" stroke="none"/>
  <path d="M106 56L177 22L249 56V119L177 156L106 121Z" fill="#f99f53"/>
  <path d="M106 56L177 91V156L106 121Z" fill="#ffbd76"/>
  <path d="M106 56L177 22L249 56L177 91Z" fill="#ffe2ab"/>
  <path d="M133 43L205 77V102L223 93V68L151 34Z" fill="#fff8e8"/>
  <path d="M120 87L154 103V127L120 110Z" fill="#fff"/><path d="M127 97V108M132 100V111M139 103V114M145 106V117" stroke-width="3"/>
  <circle cx="252" cy="112" r="24" fill="#fffaf4"/><path d="M241 112L249 120L264 104" stroke-width="4" stroke="#00805a"/>
  <path d="M66 64H89M57 76H80M71 88H91" stroke-width="3"/>`],
 crm: ['#ffe2e6', `
  <path d="M70 32H290L264 60H96Z" fill="#fffcfb"/><path d="M101 69H259L231 98H129Z" fill="#ffa0b0"/><path d="M137 107H223L194 137V150H166V137Z" fill="#fa6f89"/>
  <circle cx="268" cy="115" r="26" fill="#fff"/><path d="M260 123L276 107M260 107H276V123" stroke-width="3"/>
  <circle cx="81" cy="97" r="7" fill="#ffe788"/><circle cx="102" cy="120" r="4" fill="#fff"/>`],
 quickmart: ['#dcf0ff', `
  <rect x="94" y="39" width="185" height="114" rx="12" fill="#73adf6"/><rect x="86" y="31" width="185" height="114" rx="12" fill="white"/>
  <path d="M86 56H270"/><path d="M102 43H103M113 43H114M124 43H125" stroke-width="5"/>
  <path d="M112 81L124 92L112 103M136 103H157" stroke-width="4" stroke="#2462da"/>
  <path d="M181 72H244L231 107H194L176 65H165" fill="#90caff" stroke-width="3"/><path d="M190 88H237M205 73V106M223 73L217 106"/>
  <circle cx="199" cy="119" r="6" fill="#233e6c"/><circle cx="226" cy="119" r="6" fill="#233e6c"/>`],
 generic: ['#e2eeff',`<rect x="94" y="39" width="185" height="110" rx="15" fill="#87b1ff"/><rect x="85" y="30" width="185" height="110" rx="15" fill="#fff"/><path d="M85 55H270M148 78L130 95L148 112M204 78L222 95L204 112M185 69L168 120" stroke-width="4"/>`]
};
const viewer = $('#viewer');
let projects = [], category='All', fromCard=null;
function card(p,i) {
  const [tint, art] = Object.hasOwn(posters,p.lab) ? posters[p.lab] : posters.generic;
  return `<a class="card" href="#project/${esc(p.id)}" data-cat="${esc(p.category)}">
    <div class="poster" aria-hidden="true" style="--tint:${tint}"><span class="number">${String(i+1).padStart(2,'0')}</span>
    <svg viewBox="0 0 360 180" fill="none" stroke="#1d365d" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${art}</svg></div>
    <div class="description"><div class="line"><h3>${esc(p.title)}</h3>${icon('arrow')}</div><p>${esc(p.summary)}</p>
    <div class="tags">${p.tags.map(t=>'<span>'+esc(t)+'</span>').join('')}</div></div></a>`;
}
function list(){
  $('#cards').innerHTML = projects.map((p,i)=>category==='All'||p.category===category?card(p,i):'').join('');
  all('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===category));
}
const stat = (value,label) => `<div class="stat"><b>${esc(value)}</b>${esc(label)}</div>`;
const inr = n => '₹'+n.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
function table(head,rows) {
 return '<div class="tablebox"><table><thead><tr>'+head.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(row=>'<tr>'+row.map(cell=>'<td>'+esc(cell)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function experiment(title,body){
  $('#lab').innerHTML = '<div class="example"><span class="micro">In your browser</span><h3>'+title+'</h3>'+body+'</div>';
}
function choices(labels,init,change) {
  const box=$('#choices');
  box.innerHTML=labels.map(label=>'<button>'+esc(label)+'</button>').join('');
  const buttons=all('button',box);
  function choose(i){buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));change(i)}
  buttons.forEach((b,i)=>b.onclick=()=>choose(i));
  choose(init);
}
// Independent, small teaching examples. They use no server, private source or raw exports.
const labs = {
  payflow(){
    experiment('Reconcile one payment',`
      <p>Try a ₹1,000 capture. This calculator rounds the merchant fee to paise, then applies 18% tax to that fee.</p>
      <label for="refund">Refund · <output id="rf"></output></label>
      <input type="range" min="0" max="900" step="10" id="refund" value="100">
      <label for="fee">Merchant rate · <output id="rate"></output></label>
      <input type="range" min="0" max="300" step="5" id="fee" value="150">
      <div id="numbers" class="stats" aria-live="polite"></div>
      <details><summary>Compare the recorded batches</summary>${table(['Run','New events','Payments','Net payout'],[['01',156,122,inr(484910.39)],['02',91,207,inr(700308.4)],['Repeat 02',0,207,inr(700308.4)]])}</details>`);
    function calc(){
      const refund=+$('#refund').value, rate=+$('#fee').value;
      const feePaise=Math.round(100000*rate/10000), taxPaise=Math.round(feePaise*18/100);
      $('#rf').textContent=inr(refund);
      $('#rate').textContent=rate+' basis points';
      $('#numbers').innerHTML=stat(inr(feePaise/100),'Fee')+stat(inr(taxPaise/100),'Tax on fee')+
        stat(inr((100000-100*refund-feePaise-taxPaise)/100),'Net payout');
    }
    $('#refund').oninput=$('#fee').oninput=calc;
    calc();
  },
  fleetpulse(){
    experiment('Classify a sensor reading',`
      <p>Try an illustrative refrigerated shipment with a 2–8 °C target. The sensor’s physical range is much wider.</p>
      <label for="temperature">Temperature · <output id="degrees"></output></label>
      <input type="range" min="-90" max="80" step="1" id="temperature" value="11">
      <label for="delay">Arrival delay · <output id="minutes"></output></label>
      <input type="range" min="0" max="30" step="1" id="delay" value="15">
      <label><input type="checkbox" id="nokey">Remove shipment ID</label>
      <div class="answer" id="classification" aria-live="polite"></div>`);
    function check(){
      const t=+$('#temperature').value, d=+$('#delay').value;
      $('#degrees').textContent=t+' °C';$('#minutes').textContent=d+' min';
      $('#classification').textContent=$('#nokey').checked?'Quarantine · cannot join to a shipment.':
        t< -80||t>65?'Quarantine · reading outside the sensor range.':
        d>15?'Quarantine · more than 15 minutes late.':
        t<2||t>8?'Accepted reading · outside the cargo target. Flag a temperature excursion.':
        'Accepted reading · within the cargo target.';
    }
    all('#lab input').forEach(el=>el.oninput=check);
    check();
  },
  retail(){
    experiment('Run eight sample events',`
      <p>Try this miniature order feed. Order D has a bad update. Change the quantity, then rebuild to see which version wins.</p>
      <label><input id="fix" type="checkbox">Correct D’s latest quantity from −1 to 3</label>
      <div class="controls"><button id="rebuild" class="button primary">Run pipeline</button><button id="reset">Reset</button></div>
      <div id="retail-report" aria-live="polite"></div>
      <div class="options" id="choices"></div>
      <div id="eventTable"></div>`);
    let old='', run=0, view=0, rows=[];
    function renderTable(){
      const set=rows.filter(r=>view===0||view===1&&r.state==='Current'||view===2&&r.state==='Invalid');
      $('#eventTable').innerHTML=set.length?table(['Order','Version','Qty','Price','Result'],set.map(r=>[r.id,r.v,r.qty,'₹'+r.unit,r.state])):'<p>No invalid rows in the latest run.</p>';
    }
    function execute(){
      const fixed=$('#fix').checked;
      const incoming=[['A',1,1,120],['B',1,2,80],['D',1,1,70],['A',2,2,120],['C',1,4,50],['E',2,3,60],['D',2,fixed?3:-1,70],['E',1,1,60]];
      const current=new Map();
      rows=incoming.map(([id,v,qty,unit])=>({id,v,qty,unit}));
      for (const row of rows){
        if (!row.id || row.qty<=0 || row.unit<0) {row.state='Invalid';continue}
        const prev=current.get(row.id);
        if (!prev || prev.v<row.v) current.set(row.id,row);
      }
      for (const row of rows) if (!row.state) row.state=current.get(row.id)===row?'Current':'Earlier';
      const rejected=rows.filter(r=>r.state==='Invalid').length;
      const total=[...current.values()].reduce((a,row)=>a+row.qty*row.unit,0);
      const state=JSON.stringify(rows);
      const compare=!old?'First build':state===old?'Output matches the previous build':'The correction changed the total';
      old=state;
      $('#retail-report').innerHTML='<div class="stats">'+stat(current.size,'Current orders')+stat(rows.length-current.size-rejected,'Earlier')+stat(rejected,'Rejected')+stat('₹'+total,'Current total')+'</div><div class="answer"><strong>Run '+(++run)+' · '+compare+'.</strong> '+(rejected?'D keeps version 1. A negative quantity cannot replace it.':'D now uses version 2. The older version is kept for inspection.')+'</div>';
      $('#rebuild').textContent='Rebuild & compare';
      renderTable();
    }
    choices(['All input','Current','Invalid'],0,i=>{view=i;renderTable()});
    $('#rebuild').onclick=execute;
    $('#fix').onchange=()=>{$('#rebuild').textContent='Apply & rebuild';$('#retail-report .answer').textContent='Selection changed. The table still shows the last completed run.'};
    $('#reset').onclick=()=>{$('#fix').checked=false;old='';run=0;$('#choices button').click();execute()};
    execute();
  },
  crm(){
    const cohorts=[['Webinar',314,278,141,55],['Organic Search',304,283,151,61],['Paid Search',297,265,131,63],['Referral',285,257,159,55]];
    experiment('Choose acquisition channels',`
      <p>Toggle any combination. Rates use combined counts from the recorded synthetic export.</p>
      <div class="chips">${cohorts.map(row=>'<button aria-pressed="true">'+row[0]+'</button>').join('')}</div>
      <div id="cohort" aria-live="polite"></div>`);
    const buttons=all('.chips button');
    const pct=(n,d)=>(100*n/d).toFixed(2)+'%';
    function update(){
      const selected=cohorts.filter((r,i)=>buttons[i].getAttribute('aria-pressed')==='true');
      const n=[1,2,3,4].map(k=>selected.reduce((total,row)=>total+row[k],0));
      if(!n[0]){$('#cohort').innerHTML='<p>Select at least one channel.</p>';return}
      $('#cohort').innerHTML='<div class="stats">'+stat(pct(n[3],n[0]),'Won / created')+stat(pct(n[3],n[2]),'Won / qualified')+'</div>'+
        table(['Stage','Leads','Lost','From previous'],['Created','Contacted','Qualified','Won'].map((s,i)=>[s,n[i],i?n[i-1]-n[i]:'—',i?pct(n[i],n[i-1]):'—']));
    }
    buttons.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));update()});
    update();
  },
  quickmart(){
    experiment('Move a watermark',`
      <p>Read a tiny simulated feed in timestamp order. A watermark is the latest time already processed. Add a late order to see the trade-off.</p>
      <div class="controls"><button class="button primary" id="read">Read feed</button><button id="late" class="button">Add late order</button><button id="reset">Reset</button></div>
      <div id="feedReport" aria-live="polite"></div>`);
    let feed,wm,loaded,attempt;
    function render(count,msg){
      $('#feedReport').innerHTML='<div class="stats">'+stat(wm?'09:'+wm:'None','Watermark')+stat(count,'New this read')+stat(loaded.size,'Unique orders')+'</div>'+
        table(['Order','Timestamp','State'],feed.map(([id,t])=>[id,'09:'+t,loaded.has(id)?'Loaded':t<=wm?'Missed by cutoff':'Waiting']))+
        '<div class="answer">'+esc(msg)+'</div>';
    }
    function reset(){
      feed=[['A',10],['B',20],['C',30]];wm=0;loaded=new Set();attempt=0;
      $('#late').disabled=true;$('#read').textContent='Read feed';
      render(0,'Three orders are ready to read.');
    }
    $('#read').onclick=()=>{
      const incoming=feed.filter(r=>r[1]>wm);
      incoming.forEach(([id,t])=>{loaded.add(id);wm=Math.max(wm,t)});
      $('#late').disabled=feed.length===4;
      $('#read').textContent='Read again';
      render(incoming.length,'Read '+(++attempt)+'. '+(incoming.length?'Watermark advanced to the latest timestamp.':feed.length>loaded.size?'The new order predates the watermark. An overlap window could catch it.':'Nothing newer than the saved timestamp.'));
    };
    $('#late').onclick=()=>{feed.push(['D',15]);$('#late').disabled=true;render(0,'Order D arrived out of order. Try another read.')};
    $('#reset').onclick=reset;reset();
  }
};

function route(){
  const id=location.hash.split('#project/')[1];
  const p=projects.find(r=>r.id===id);
  if(!p){
    if(viewer.open) viewer.close();
    document.title='Himanshu Pandey · Data engineering';
    return;
  }
  document.title=p.title+' · Himanshu Pandey';
  const links=[[p.demo,'Open public demo'],[p.source,'View source']].filter(([href])=>safeURL(href)).map(([href,name])=>
    '<a class="button" rel="noopener noreferrer" target="_blank" href="'+esc(safeURL(href))+'">'+name+icon('arrow')+'</a>').join('');
  $('#which').textContent=p.category+' / Project';
  $('#copy span').textContent='Copy link';
  $('#detail').innerHTML=`<h2 id="detail-title">${esc(p.title)}</h2>
    <h3>${esc(p.question||p.summary)}</h3>
    <ol class="flow">${p.flow.map(item=>'<li>'+esc(item)+'</li>').join('')}</ol>
    <div id="lab"></div><span class="micro">Recorded result</span><p>${esc(p.result)}</p>
    <span class="micro">What was checked</span><p>${esc(p.checks)}</p>
    <p class="limit">${esc(p.limit)} ${!p.source?'Project source is private.':''}</p>
    ${links?'<div class="outlinks">'+links+'</div>':''}`;
  if(Object.hasOwn(labs,p.lab)) labs[p.lab]();
  if(!viewer.open){fromCard=document.activeElement;viewer.showModal()}
  viewer.scrollTop=0;
}
function leave(){
  if (history.state?.portfolioDialog){history.back();return}
  history.replaceState(null,'',location.pathname+'#projects');
  route();$('#projects').scrollIntoView();
}
$('#close').onclick=leave;
viewer.addEventListener('cancel',e=>{e.preventDefault();leave()});
viewer.addEventListener('click',e=>{
  if(e.target!==viewer)return;
  const r=viewer.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)leave();
});
viewer.addEventListener('close',()=>{fromCard?.focus({preventScroll:true})});
$('#copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(location.href);$('#copy span').textContent='Copied!'}
  catch{prompt('Copy this project link',location.href)}
};
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#project/"]');
  if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
  e.preventDefault();history.pushState({portfolioDialog:true},'',a.hash);route();
});
window.addEventListener('popstate',route);
window.addEventListener('hashchange',()=>{if (!viewer.open)route()});
async function loadProjects(){
  try{
    const r=await fetch('projects.json',{cache:'no-cache'});
    if(!r.ok)throw new Error();
    projects=await r.json();
    const filters=['All',...new Set(projects.map(p=>p.category))];
    $('#filters').innerHTML=filters.map(f=>'<button>'+esc(f)+'</button>').join('');
    all('#filters button').forEach(button=>button.onclick=()=>{category=button.textContent;list()});
    list();
    if(!projects.some(p=>p.id==='retail'))$('#try').remove();
    route();
  }catch{
    $('#cards').innerHTML='<p>Project data could not be loaded. <a class="direct" href="highlights.pdf">Open the recorded project summaries.</a></p>';
    $('#try')?.remove();
  }
}
loadProjects();

