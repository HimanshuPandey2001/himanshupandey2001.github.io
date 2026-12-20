'use strict';
const select = document.getElementById('picker');
const form = document.getElementById('project-form');
const out = document.getElementById('final');
const json = document.getElementById('json');
const error = document.getElementById('err');
const message = document.getElementById('msg');
let projects = [];
function clearPreview(){out.hidden=true;error.textContent='';message.textContent=''}
function choose(){
  clearPreview();
  form.reset();
  const p = projects[Number(select.value)];
  if (!p) return;
  for(const input of form.elements) {
    if(!input.name) continue;
    const val=p[input.name];
    input.value=Array.isArray(val)?val.join(', '):val||'';
  }
}
function validateURL(text){
  if(!text)return;
  const url=new URL(text);
  if(url.protocol!=='https:'||url.username||url.password||url.search||url.hostname==='localhost'||/^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[|0\.)/.test(url.hostname))
    throw Error('Use a public HTTPS address without credentials or a query string.');
}
form.oninput=clearPreview;
form.onsubmit=e=>{
  e.preventDefault();clearPreview();
  try{
    const fields=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]));
    for(const [key,value] of Object.entries(fields)){
      if(!value&&!['demo','source'].includes(key))throw Error('Please complete the required fields.');
    }
    validateURL(fields.demo);validateURL(fields.source);
    for(const k of ['tags','flow'])fields[k]=fields[k].split(',').map(s=>s.trim()).filter(Boolean);
    if(fields.tags.length<1||fields.tags.length>5||fields.tags.some(s=>s.length>24))throw Error('Use 1–5 short tool names (up to 24 characters each).');
    if(fields.flow.length<2||fields.flow.length>4||fields.flow.some(s=>s.length>44))throw Error('Use 2–4 steps, each 44 characters or less.');
    const index=Number(select.value),old=projects[index];
    const id=old?.id||fields.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
    if(!id||projects.some((p,i)=>i!==index&&(p.id===id||p.title.toLowerCase()===fields.title.toLowerCase())))throw Error('Choose a unique title with at least one English letter or number.');
    const p={id,...fields,lab:old?.lab||'generic'};
    const items=projects.slice();
    if(old)items[index]=p;else items.unshift(p);
    json.value=JSON.stringify(items,null,2)+'\n';
    document.getElementById('preview').textContent=p.title+' · '+items.length+' projects. After publishing: https://himanshupandey2001.github.io/#project/'+p.id;
    out.hidden=false;out.scrollIntoView();
  }catch(err){error.textContent=err.message}
};
document.getElementById('copy-json').onclick=async()=>{
  try{await navigator.clipboard.writeText(json.value);message.textContent='Copied. Paste the full list in the GitHub editor.'}
  catch{json.select();message.textContent='Use Ctrl+C or the Copy action on the selected text.'}
};
document.getElementById('download').onclick=()=>{
  const a=document.createElement('a');
  a.download='projects.json';a.href=URL.createObjectURL(new Blob([json.value],{type:'application/json'}));
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
fetch('projects.json',{cache:'no-store'}).then(r=>r.json()).then(data=>{
  if(!Array.isArray(data)||!data.length)throw Error();
  projects=data;
  select.replaceChildren(new Option('+ Add a new project','-1'),...projects.map((p,i)=>new Option('Edit '+p.title,i)));
  select.onchange=choose;
  select.disabled=false;form.hidden=false;choose();
}).catch(()=>{select.replaceChildren(new Option('Could not load projects. Refresh before editing.',''))});
