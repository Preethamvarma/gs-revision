'use strict';
const reader=document.getElementById('reader');
const titleEl=document.getElementById('chapter-title');
const statusEl=document.getElementById('reader-status');
const chapterContent=document.getElementById('chapter-content');
const toc=document.getElementById('chapter-toc');
const allowedTags=new Set('H1 H2 H3 H4 H5 H6 P UL OL LI STRONG B EM I DEL S BLOCKQUOTE TABLE THEAD TBODY TR TH TD A IMG PRE CODE HR BR SPAN SUP SUB'.split(' '));

/* Markdown only: render escaped raw HTML as text and copy a small safe tag
   set into the page. Links and images resolve relative to their Markdown file. */
function safeURL(value, base, image) {
  if (!value) return null;
  if (!image && value.startsWith('#')) return value;
  try {
    const url=new URL(value,base), root=new URL('./',location.href);
    const local=url.origin===root.origin && url.pathname.startsWith(root.pathname);
    if (image ? local && /^https?:$/.test(url.protocol) : (local && /^https?:$/.test(url.protocol)) || url.protocol==='https:') return url.href;
  } catch {}
  return null;
}
function safeFragment(markdown, base) {
  const renderer=new marked.Renderer();
  renderer.html=token=>token.text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const template=document.createElement('template');
  template.innerHTML=marked.parse(markdown,{gfm:true,renderer});
  const result=document.createDocumentFragment();
  function copy(node,parent) {
    if(node.nodeType===Node.TEXT_NODE){parent.append(document.createTextNode(node.textContent));return;}
    if(node.nodeType!==Node.ELEMENT_NODE)return;
    if(!allowedTags.has(node.tagName)){for(const child of node.childNodes)copy(child,parent);return;}
    const el=document.createElement(node.tagName.toLowerCase());
    if(node.tagName==='A'){
      const href=safeURL(node.getAttribute('href'),base,false);
      if(href)el.setAttribute('href',href);
    } else if(node.tagName==='IMG'){
      const alt=node.getAttribute('alt')||'Illustration';
      const src=safeURL(node.getAttribute('src'),base,true);
      if(!src){parent.append(document.createTextNode(alt));return;}
      el.src=src;el.alt=alt;el.loading='lazy';el.decoding='async';
    } else if(node.tagName==='OL'){
      const start=node.getAttribute('start');
      if(start && /^\d+$/.test(start))el.setAttribute('start',start);
    }
    if(node.tagName==='BLOCKQUOTE')el.className='callout';
    for(const child of node.childNodes)copy(child,el);
    if(node.tagName==='TABLE'){
      const wrap=document.createElement('div');wrap.className='table-scroll';wrap.append(el);parent.append(wrap);
    } else parent.append(el);
  }
  for(const child of template.content.childNodes)copy(child,result);
  return result;
}
function display(markdown, chapter) {
  const base=new URL(chapter.path,location.href);
  const fragment=safeFragment(markdown.replace(/^\uFEFF/,''),base);
  const first=[...fragment.children][0];
  let heading=chapter.title.replace(/^\d+\.\s*/,'');
  if(first?.tagName==='H1'){heading=first.textContent.trim()||heading;first.remove();}
  titleEl.textContent=heading;
  document.title=heading+' | Strike Goal';
  const used=new Set();
  function unique(text) {
    const slug=text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'')||'section';
    let id=slug,n=2;
    while(used.has(id))id=slug+'-'+n++;
    used.add(id);return id;
  }
  let section=null;
  for(const node of [...fragment.childNodes]){
    if(node.nodeType===Node.TEXT_NODE && !node.textContent.trim())continue;
    // A # heading following the title is treated as a major section as well.
    if(node.nodeType===Node.ELEMENT_NODE && ['H1','H2'].includes(node.tagName)){
      section=document.createElement('section');section.className='section';
      const h=document.createElement('h2');h.append(...node.childNodes);
      h.id=unique(h.textContent);section.append(h);chapterContent.append(section);
      const link=document.createElement('a');link.href='#'+encodeURIComponent(h.id);link.textContent=h.textContent;
      toc.append(link);continue;
    }
    if(!section){section=document.createElement('section');section.className='section';chapterContent.append(section);}
    if(node.nodeType===Node.ELEMENT_NODE && /^H[3-6]$/.test(node.tagName))node.id=unique(node.textContent);
    if(node.nodeType===Node.ELEMENT_NODE && node.tagName==='P'){
      const label=node.textContent.trim().replace(/\s+/g,' ');
      if(/^(Important for (?:TG SI(?: Mains)?|UPSC(?: CSE)?)(?:\s*(?:[|·,]| and )\s*Important for (?:TG SI(?: Mains)?|UPSC(?: CSE)?))*)$/i.test(label)){
        const row=document.createElement('div');row.className='badge-row';
        label.split(/\s*(?:[|·,]| and )\s*/).forEach(label=>{const badge=document.createElement('span');badge.className='badge';badge.textContent=label;row.append(badge);});
        section.append(row);continue;
      }
    }
    section.append(node);
  }
  if(!chapterContent.textContent.trim())throw Error('This chapter file is empty.');
  toc.hidden=!toc.children.length;statusEl.hidden=true;
  if(location.hash){
    try{document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();}catch{}
  }
}
(async function(){
  try {
    const path=new URL(location.href).searchParams.get('chapter');
    const {items}=await MarkdownChapters.load(subjects);
    const chapter=items.find(c=>c.path===path);
    if(!chapter)throw Error('This chapter is not registered in the chapter index.');
    const subject=subjects.find(s=>s.id===chapter.subject);
    const back='index.html#notes/'+chapter.subject;
    document.getElementById('nav-notes').href=back;
    const crumb=document.getElementById('crumb'), link=crumb.querySelector('a');
    link.href=back;link.textContent=subject.title;
    crumb.append(' / '+chapter.title);
    titleEl.textContent=chapter.title.replace(/^\d+\.\s*/,'');
    const response=await fetch(chapter.path,{cache:'no-cache'});
    if(!response.ok)throw Error('Chapter file could not be loaded. Check the file name and its folder.');
    const text=await response.text();
    if(/^\s*<!doctype html/i.test(text))throw Error('Expected a Markdown file, but the server returned an HTML page.');
    display(text,chapter);
  }catch(error){
    chapterContent.replaceChildren();toc.replaceChildren();toc.hidden=true;
    statusEl.hidden=false;statusEl.textContent=error.message||'Unable to load chapter.';
  }finally{reader.setAttribute('aria-busy','false');}
})();
