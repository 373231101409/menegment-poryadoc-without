
let questions=[], index=0;
let correct=0, wrong=0, answered=0;
const batches=[[1,40],[41,80],[81,120],[121,160],[161,200],[201,240],[241,280],[281,291]];
let batchIndex=0;

fetch('questions.json').then(r=>r.json()).then(q=>{questions=q;show();});

function show(){
 let q=questions[index];
 document.getElementById('counter').innerText=`Вопрос ${q.id}`;
 document.getElementById('question').innerText=q.question;
 let o=document.getElementById('options');o.innerHTML='';
 q.options.forEach((t,i)=>{
  let b=document.createElement('button');b.innerText=t;
  b.onclick=()=>select(i);
  o.appendChild(b);
 });
}

function select(i){
 let q=questions[index];
 let btns=document.querySelectorAll('#options button');
 btns.forEach((b,idx)=>{
  if(idx===q.correct) b.classList.add('correct');
  if(idx===i && i!==q.correct) b.classList.add('wrong');
 });
 answered++;
 if(i===q.correct) correct++; else wrong++;
 setTimeout(()=>{index++; checkBatch();},600);
}

function checkBatch(){
 let end=batches[batchIndex][1];
 if(index>=end){
  document.getElementById('result').innerText=
  `Результат партии:
   Правильных: ${correct}
   Неправильных: ${wrong}
   Неотвеченных: ${(end-batches[batchIndex][0]+1)-answered}`;
 } else show();
}

function nextBatch(){
 batchIndex++;
 if(batchIndex<batches.length){
  index=batches[batchIndex][0]-1;
  correct=wrong=answered=0;
  document.getElementById('result').innerText='';
  show();
 }
}

function finish(){
 alert(`Итог:
 Правильных: ${correct}
 Неправильных: ${wrong}
 Неотвеченных: ${questions.length-answered}`);
}

function restart(){
 location.reload();
}
