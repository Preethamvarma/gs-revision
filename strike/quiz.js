(() => {
 const quiz=document.querySelector('#quiz');if(!quiz)return;
 let questions;
 try{questions=JSON.parse(document.querySelector('#question-data').textContent)}catch(e){quiz.textContent='Practice questions could not be loaded.';return}
 const host=quiz.querySelector('.questions'), score=quiz.querySelector('.score');
 let answered=0,correct=0;
 const render=()=>{
  answered=0;correct=0;host.replaceChildren();update();
  questions.forEach((q,i)=>{
   const article=document.createElement('article');article.className='q';
   const label=document.createElement('small');label.textContent=q.model+' · '+q.level;
   const h=document.createElement('h3');h.textContent=(i+1)+'. '+q.question;
   article.append(label,h);
   const buttons=q.options.map((value,j)=>{
    const b=document.createElement('button');b.type='button';b.textContent='ABCD'[j]+'. '+value;article.append(b);return b;
   });
   const feedback=document.createElement('div');feedback.className='feedback';feedback.hidden=true;feedback.setAttribute('role','status');article.append(feedback);
   let done=false;
   buttons.forEach((b,j)=>b.addEventListener('click',()=>{
    if(done)return;done=true;answered++;
    if(j===q.answer)correct++;
    buttons.forEach(x=>x.disabled=true);buttons[q.answer].classList.add('correct');if(j!==q.answer)b.classList.add('wrong');
    const result=document.createElement('strong');result.textContent=(j===q.answer?'Correct. ':'Incorrect. ')+'Answer: '+'ABCD'[q.answer]+'. '+q.options[q.answer];
    const explanation=document.createElement('p');explanation.textContent=q.explanation;
    feedback.append(result,explanation);feedback.hidden=false;update();
   }));host.append(article);
  });
 };
 function update(){score.textContent=correct+' correct · '+answered+' attempted of '+questions.length}
 quiz.querySelector('.reset').addEventListener('click',render);render();
})();
