(() => {
  "use strict";
  const catalog=window.GS_CATALOG||[];
  const root=document.body.dataset.root||"./";
  const page=document.body.dataset.page;
  const $=(id)=>document.getElementById(id);
  const el=(name,cls,text)=>{const e=document.createElement(name);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
  const store={get(key,fallback){try{const v=localStorage.getItem("gs-revision:"+key);return v===null?fallback:JSON.parse(v);}catch{return fallback;}},set(key,val){try{localStorage.setItem("gs-revision:"+key,JSON.stringify(val));return true;}catch{return false;}}};
  window.GS_STORE=store;
  let theme=store.get("theme",window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
  if(!["light","dark"].includes(theme))theme="light";
  let size=Number(store.get("font-size",16));if(!Number.isFinite(size))size=16;size=Math.max(14,Math.min(22,size));
  const apply=()=>{document.documentElement.dataset.theme=theme;document.documentElement.style.setProperty("--base",size+"px");if($("theme-toggle")){$("theme-toggle").textContent=theme==="light"?"Dark":"Light";$("theme-toggle").setAttribute("aria-label","Switch to "+(theme==="light"?"dark":"light")+" mode");}if($("font-down"))$("font-down").disabled=size<=14;if($("font-up"))$("font-up").disabled=size>=22;};
  const header=$("site-header");
  if(header){
    header.className="site-header";const bar=el("div","container bar");const brand=el("a","brand");brand.href=root+"index.html";brand.append(el("span","brand-mark","GS"),el("span","","GS Revision"));bar.append(brand);const tools=el("div","tools");
    [["font-down","A−","Decrease text size",()=>{size=Math.max(14,size-1);store.set("font-size",size);apply();}],["font-up","A+","Increase text size",()=>{size=Math.min(22,size+1);store.set("font-size",size);apply();}],["theme-toggle","Dark","Switch colour theme",()=>{theme=theme==="dark"?"light":"dark";store.set("theme",theme);apply();}]].forEach(([id,label,aria,fn])=>{let b=el("button","",label);b.id=id;b.type="button";b.setAttribute("aria-label",aria);b.onclick=fn;tools.append(b);});
    bar.append(tools);header.append(bar);
  }
  apply();
  if($("site-footer")){$("site-footer").className="site-footer";let f=el("div","container");f.append(el("span","","GS Revision · Independent study resource · TG SI Mains & UPSC CSE"));$("site-footer").append(f);}
  const label=(priority)=>{let out=el("div","tags");priority.forEach(p=>out.append(el("span","tag "+(p==="TG SI"?"tg":"upsc"),"Important for "+p)));return out;};
  const statusLabel=(s)=>({planned:"Planned",demo:"Demonstration only",verified:"Verified",draft:"Draft",review:"Under verification",pending:"Awaiting sources"}[s]||"Planned");
  const openable=(c)=>Boolean(c.path)&&["demo","verified","draft","review","pending"].includes(c.status);
  const subjectPath=(s)=>root+"subjects/"+encodeURIComponent(s.folder)+"/index.html";
  const term=(v)=>String(v||"").trim().toLowerCase();
  const currentFilters=()=>({q:term($("search")?.value),p:$("exam-filter")?.value||"",status:$("status-filter")?.value||""});
  function matches(c,s,f){return (!f.q||term([s.title,c.title,...(c.keywords||[])].join(" ")).includes(f.q))&&(!f.p||c.priority.includes(f.p))&&(!f.status||c.status===f.status);}
  function empty(){return el("p","empty","No matching subjects or chapters. Try a different search or filter.");}
  function chapterRow(c,s,index){let row=el("article","chapter-row");row.id=c.id;row.append(el("span","number",String(index+1).padStart(2,"0")));const content=el("div");const title=el(openable(c)?"a":"span","row-title",c.title);if(openable(c))title.href=root+c.path;let h=el("h3");h.append(title);content.append(h,label(c.priority));row.append(content);let state=el("div","state");state.append(el("span","tag "+c.status,statusLabel(c.status)));row.append(state);return row;}
  function wire(render){["search","exam-filter","status-filter"].forEach(id=>$(id)?.addEventListener(id==="search"?"input":"change",render));render();}
  if(page==="home"){
    const all=catalog.flatMap(s=>s.chapters);let stats=$("stats");[[catalog.length,"Subjects"],[all.length,"Indexed chapters"],[all.filter(c=>c.status==="verified").length,"Verified chapters"],[all.filter(c=>c.status==="demo").length,"Demonstration"]].forEach(([n,t])=>{let d=el("div");d.append(el("strong","",n),el("span","",t));stats.append(d);});
    wire(()=>{const f=currentFilters(),results=$("results");results.replaceChildren();const visible=catalog.map(s=>({s,cs:s.chapters.filter(c=>matches(c,s,f))})).filter(x=>x.cs.length);
      const isSearch=Boolean(f.q||f.p||f.status);
      $("result-count").textContent=isSearch?visible.reduce((n,x)=>n+x.cs.length,0)+" matching chapters":visible.length+" subjects";
      if(!visible.length){results.append(empty());return;}
      visible.forEach(({s,cs})=>{if(isSearch){let card=el("div","subject-card"),h=el("h3");let a=el("a","",s.title);a.href=subjectPath(s);h.append(a);card.append(h,el("div","meta",cs.length+" matching chapters"));const list=el("ul");cs.slice(0,8).forEach(c=>{let li=el("li"),link=el("a","",c.title);link.href=openable(c)?root+c.path:subjectPath(s)+"#"+c.id;li.append(link,el("span","small muted"," · "+statusLabel(c.status)));list.append(li);});card.append(list);if(cs.length>8){let a=el("a","subject-arrow","View complete subject →");a.href=subjectPath(s);card.append(a);}results.append(card);}else{let a=el("a","subject-card");a.href=subjectPath(s);a.append(el("h3","",s.title),label(s.priority),el("span","meta",s.chapters.length+" chapters · "+s.chapters.filter(c=>c.status==="verified").length+" verified"),el("span","subject-arrow","Chapter index →"));results.append(a);}});
    });
  }
  if(page==="subject"){
    const s=catalog.find(s=>s.id===document.body.dataset.subject);if(!s){$("subject-title").textContent="Subject not found";$("subject-summary").textContent="Return to the homepage to choose a subject.";$("results").append(empty());return;}
    document.title=s.title+" • GS Revision";$("subject-title").textContent=s.title;$("crumb-subject").textContent=s.title;$("subject-priority").append(label(s.priority));$("subject-summary").textContent=s.chapters.length+" indexed chapters · "+s.chapters.filter(c=>c.status==="verified").length+" verified";
    wire(()=>{let f=currentFilters(),cs=s.chapters.filter(c=>matches(c,s,f));$("result-count").textContent=cs.length+" / "+s.chapters.length+" chapters";$("results").replaceChildren();if(!cs.length){$("results").append(empty());return;}cs.forEach(c=>$("results").append(chapterRow(c,s,s.chapters.indexOf(c))));});
    if(location.hash)document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  }
  if(page==="chapter"){
    const id=document.body.dataset.chapter;const s=catalog.find(s=>s.chapters.some(c=>c.id===id));const c=s?.chapters.find(c=>c.id===id);
    if(s&&c){
      if($("subject-link")){$("subject-link").textContent=s.title;$("subject-link").href=subjectPath(s);}
      if($("chapter-priority"))$("chapter-priority").append(label(c.priority),el("span","tag "+c.status,statusLabel(c.status)));
      if($("chapter-nav")){
        const i=s.chapters.indexOf(c),nav=$("chapter-nav");const back=el("a","button","← Chapter index");back.href=subjectPath(s)+"#"+c.id;nav.append(back);
        const next=s.chapters.slice(i+1).find(openable);if(next){let a=el("a","button","Next available chapter →");a.href=root+next.path;nav.append(a);}
      }
    }
  }
})();
