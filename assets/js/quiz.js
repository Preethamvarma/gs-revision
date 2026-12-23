(() => {
  "use strict";
  const node=document.getElementById("quiz-data"),list=document.getElementById("questions");
  if(!node||!list)return;
  let questions;
  try{questions=JSON.parse(node.textContent);}catch{list.textContent="Unable to read the question data.";return;}
  if(!Array.isArray(questions)||!questions.length){list.textContent="MCQs will be added after the chapter is verified.";return;}
  const valid=questions.every(q=>q.id&&q.prompt&&Array.isArray(q.options)&&q.options.length===4&&Number.isInteger(q.correct)&&q.correct>=0&&q.correct<4&&q.explanation);
  if(!valid||new Set(questions.map(q=>q.id)).size!==questions.length){list.textContent="Invalid question data. Please check the chapter file.";return;}
  const key="quiz:"+document.body.dataset.chapter;
  const store=window.GS_STORE;
  const loaded=store?.get(key,{})||{};
  let attempts=Object.fromEntries(questions.filter(q=>Number.isInteger(loaded[q.id])&&loaded[q.id]>=0&&loaded[q.id]<4).map(q=>[q.id,loaded[q.id]]));
  let subset=questions;
  const make=(tag,cls,txt)=>{let e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;};
  const score=document.getElementById("quiz-score"),reset=document.getElementById("quiz-reset"),retry=document.getElementById("quiz-retry");
  function updateSummary(){const answered=subset.filter(q=>attempts[q.id]!==undefined).length;const correct=subset.filter(q=>attempts[q.id]===q.correct).length;score.textContent=correct+" correct · "+answered+"/"+subset.length+" attempted";retry.disabled=!questions.some(q=>attempts[q.id]!==undefined&&attempts[q.id]!==q.correct);}
  function save(){store?.set(key,attempts);}
  function render(){list.replaceChildren();subset.forEach(q=>{
    const article=make("article","question");article.id=q.id;article.append(make("p","small muted",q.model||"Original MCQ"),make("h3","",q.prompt));
    const opts=make("div","options");article.append(opts);
    const feedback=make("div","feedback");feedback.setAttribute("role","status");feedback.hidden=true;article.append(feedback);
    const btns=q.options.map((label,i)=>{let b=make("button","option");b.type="button";b.append(make("span","option-letter",String.fromCharCode(65+i)),make("span","",label));b.addEventListener("click",()=>{if(attempts[q.id]!==undefined)return;attempts[q.id]=i;save();reveal();updateSummary();feedback.focus();});opts.append(b);return b;});
    function reveal(){const chosen=attempts[q.id];if(chosen===undefined)return;btns.forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add("correct");if(i===chosen&&chosen!==q.correct)b.classList.add("incorrect");b.setAttribute("aria-label",String.fromCharCode(65+i)+". "+q.options[i]+(i===q.correct?" — correct answer":"")+(i===chosen?" — selected":""));});feedback.hidden=false;feedback.tabIndex=-1;feedback.replaceChildren(make("p","score",(chosen===q.correct?"Correct. ":"Incorrect. ")+"Correct answer: "+String.fromCharCode(65+q.correct)),make("p","",q.explanation));}
    reveal();list.append(article);
  });updateSummary();}
  reset.addEventListener("click",()=>{attempts={};subset=questions;save();render();});
  retry.addEventListener("click",()=>{subset=questions.filter(q=>attempts[q.id]!==undefined&&attempts[q.id]!==q.correct);if(!subset.length)return;subset.forEach(q=>delete attempts[q.id]);save();render();});
  render();
})();
