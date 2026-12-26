const main=document.querySelector('main');
const icons={
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 test:'M9 5H5v17h14V5h-4 M9 3h6v4H9z M8 14l3 3 5-6',
 arrow:'M4 12h16m-7-7 7 7-7 7',
 plus:'M5 12h14M12 5v14',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2Q3 12 12 22Q21 12 12 2',
 law:'M2 9l10-6 10 6H2m4 3v6m6-6v6m6-6v6M2 21h20',
 graph:'M4 20v-6m7 6V9m7 11V5M2 9l7-5 4 1 7-4',
 history:'M3 4v6h6M3 10a9 9 0 1 1 1 7M12 7v6l4 2'
};
const icon=k=>'<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const entries=(list,empty)=>list.length?list.map(x=>'<a class="entry" href="'+esc(x.path.endsWith('.md')?MarkdownChapters.href(x.path):x.path)+'">'+esc(x.title)+icon('arrow')+'</a>').join(''):'<p>'+empty+'</p>';
let goal={},key;
let markdownIndex={items:[],warnings:[]}, indexReady=false, indexError=false;
MarkdownChapters.load(subjects).then(result=>{markdownIndex=result;indexReady=true;refreshNotesIndex();}).catch(()=>{indexReady=true;indexError=true;refreshNotesIndex();});
function refreshNotesIndex(){const input=main.querySelector('input[type=search]');if(input)input.dispatchEvent(new Event('input'));}
function home(){
 const date=new Date();
 const today=date.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'});
 const next='strike:'+date.toDateString();
 if(key!==next){key=next;goal={};try{goal=JSON.parse(localStorage.getItem(key))||{}}catch{}}
 main.innerHTML=`<section class="hero"><small>${today}</small><h1>Today’s focus</h1>
 <div id="goal"></div></section>
 <div class="pair">
 <a class="card" href="#notes"><i>${icon('book')}</i><div><h2>Notes</h2><p>Browse NCERT chapters by subject.</p></div>${icon('arrow')}</a>
 <a class="card" href="#tests"><i>${icon('test')}</i><div><h2>Test Series</h2><p>Practise for UPSC CSE Prelims and Mains.</p></div>${icon('arrow')}</a>
 </div>
 <div class="heading"><h2>Quick access</h2><a href="#notes">All subjects ${icon('arrow')}</a></div>
 <div class="shortcuts">${['Geography','Polity','Economy & Agriculture','Ancient History'].map((name,i)=>'<a href="#notes/'+subjects[i].id+'">'+icon(['globe','law','graph','history'][i])+name+'</a>').join('')}</div>`;
 drawGoal(false);
}
function drawGoal(edit){
 const box=document.querySelector('#goal');
 if(edit){
 box.innerHTML='<form><input aria-label="Study goal" maxlength="90" required placeholder="Read a Geography chapter"><button>Save</button><button class="light" type="button">Cancel</button></form>';
 const input=box.querySelector('input');input.value=goal.text||'';input.focus();
 box.querySelector('.light').onclick=()=>drawGoal(false);
 box.querySelector('form').onsubmit=e=>{e.preventDefault();if(input.value.trim()){goal={text:input.value.trim(),done:false};save()}};
 }else if(goal.text){
 box.innerHTML='<label><input type="checkbox" '+(goal.done?'checked':'')+'><span>'+esc(goal.text)+'</span></label><button class="light">Edit goal</button>';
 box.querySelector('input').onchange=e=>{goal.done=e.target.checked;save()};
 }else box.innerHTML='<p>What would you like to finish today?</p><button>'+icon('plus')+' Set a goal</button>';
 if(!edit)box.querySelector('button').onclick=()=>drawGoal(true);
 function save(){drawGoal(false);try{localStorage.setItem(key,JSON.stringify(goal))}catch{box.insertAdjacentHTML('beforeend','<p>Saved for this session only.</p>')}}
}
function notes(id){
 main.innerHTML='<h1>Notes</h1><p>Choose a subject to open its chapter index.</p><input type="search" aria-label="Search subjects and chapters" placeholder="Search subjects and chapters"><div class="subjects"></div><p hidden id="none">No matching subjects or chapters.</p><p id="index-status" role="status" hidden></p>';
 const grid=main.querySelector('.subjects');
 function show(q){
 const expanded=new Set([...grid.querySelectorAll('details[open]')].map(el=>el.dataset.subject));
 grid.innerHTML='';
 subjects.forEach(s=>{
 const matches=s.title.toLowerCase().includes(q);
 const all=[...s.chapters,...markdownIndex.items.filter(c=>c.subject===s.id)];
 const chapters=matches?all:all.filter(c=>c.title.toLowerCase().includes(q));
 if(!matches&&!chapters.length)return;
 const el=document.createElement('details');
 el.dataset.subject=s.id;el.open=q?!!chapters.length:s.id===id||expanded.has(s.id);
 el.innerHTML='<summary>'+esc(s.title)+icon('plus')+'</summary>'+entries(chapters,'The first chapter will appear here after review.');
 grid.append(el);
 });
 main.querySelector('#none').hidden=!!grid.children.length;
 const status=main.querySelector('#index-status');
 status.textContent=!indexReady?'Loading new chapters…':indexError?'New Markdown chapters could not be loaded. Existing HTML chapters remain available.':markdownIndex.warnings.join(' ');
 status.hidden=!status.textContent;
 }
 show('');main.querySelector('input').oninput=e=>show(e.target.value.trim().toLowerCase());
}
function series(track){
 const current=track==='Mains'?'Mains':'Prelims';
 main.innerHTML=`<small>UPSC CSE</small><h1>Test Series</h1>
 <div class="tracks">${Object.keys(tests).map(t=>'<a href="#tests/'+t+'" '+(t===current?'aria-current="page"':'')+'>'+t+'</a>').join('')}</div>
 <section class="panel"><h2>${current==='Mains'?'Answer writing':'Objective practice'}</h2>${entries(tests[current],'No '+current+' tests have been published yet.')}</section>`;
}
function render(){
 let [route,id]=location.hash.slice(1).split('/');
 if(!['notes','tests'].includes(route))route='home';
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+route?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 document.title=({home:'Home',notes:'Notes',tests:'Test Series'})[route]+' | Strike Goal';
 if(route==='notes')notes(id);else if(route==='tests')series(id);else home();
 main.focus({preventScroll:true});window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&document.querySelector('#goal')&&key!=='strike:'+new Date().toDateString())home()});
render();
