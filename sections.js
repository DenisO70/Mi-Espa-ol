function picture(i,symbol){
 const [,ru]=nouns[i];
 if(i>=16)return '<div class="picture noun-symbol" role="img" aria-label="'+esc(ru)+'">'+symbol+'</div>';
 return '<div class="picture" role="img" aria-label="Иллюстрация: '+ru+'" style="background-position:'+i%4*100/3+'% '+Math.floor(i/4)*100/3+'%"><span aria-hidden="true">'+symbol+'</span></div>';
}
function conjugationTable(words,columns){
 const heads=columns.map(c=>'<th scope="col">'+c.title+'</th>').join('');
 const rows=persons.map((person,p)=>'<tr><th scope="row">'+person+'</th>'+columns.map((c,i)=>'<td lang="es">'+ticketForm(words[i],c.t,p)+'</td>').join('')+'</tr>').join('');
 return '<div class="tablewrap" tabindex="0" aria-label="Таблица спряжения"><table><thead><tr><th scope="col">Лицо</th>'+heads+'</tr></thead><tbody>'+rows+'</tbody></table></div>';
}
let theoryTopic=0;
const theoryLessons=[
 lessons[0],lessons[1],
 {symbol:'✓',when:'Результат к настоящему моменту',rule:'Поставьте haber в presente и добавьте причастие. Для -ar оно оканчивается на -ado, для -er и -ir — на -ido.',tip:'Причастие после haber одинаково для всех лиц. У некоторых глаголов особая форма, например hecho и visto.',example:'Hoy ya he comido.',translation:'Сегодня я уже поел.'},
 {symbol:'↺',when:'Привычки и описание в прошлом',rule:'Для -ar добавьте к основе -aba, -abas, -aba, -ábamos, -abais, -aban. Для -er и -ir — -ía, -ías, -ía, -íamos, -íais, -ían.',tip:'Запомните три особые формы для yo — era (ser), iba (ir), veía (ver).',example:'De niño vivía en Sevilla.',translation:'В детстве я жил в Севилье.'},
 lessons[2],lessons[3],
 {symbol:'→',when:'Планы и намерения',rule:'Поставьте ir в presente, затем добавьте a и инфинитив основного глагола.',tip:'Для nosotros получится vamos a, для vosotros — vais a. Инфинитив сохраняет свою форму.',example:'Mañana voy a visitar a Ana.',translation:'Завтра я собираюсь навестить Ану.'}
];
const irregularVerbs='ser estar ir haber tener hacer poder decir ver dar saber querer venir poner salir traer oír conocer seguir pedir sentir dormir volver encontrar pensar empezar jugar leer escribir abrir morir andar conducir caer mantener reír'.split(' ');
function irregularTable(){
 const gloss=new Map(verbs);
 gloss.set('haber','вспомогательный глагол');
 const groups=irregularVerbs.map(v=>'<tbody>'+persons.map((person,p)=>'<tr>'+(p===0?'<th scope="rowgroup" rowspan="6" class="verb-heading"><b lang="es">'+v+'</b><small>'+esc(gloss.get(v))+'</small></th>':'')+'<th scope="row">'+person+'</th>'+ticketTenses.slice(0,5).map((_,n)=>'<td lang="es">'+ticketForm(v,n,p)+'</td>').join('')+'</tr>').join('')+'</tbody>').join('');
 return '<h2>Неправильные глаголы</h2><p class="sub">'+irregularVerbs.length+' глаголов · формы для всех шести лиц</p><div class="tablewrap" tabindex="0" aria-label="Спряжение неправильных глаголов"><table><thead><tr><th>Глагол и перевод</th><th>Лицо</th>'+ticketTenses.slice(0,5).map((name,i)=>'<th scope="col">'+(i===1?'Pretérito perfecto simple (indefinido)':name)+'</th>').join('')+'</tr></thead>'+groups+'</table></div>';
}
let firstTheoryTicket=null;
function theory(){
 const groups=[['Настоящее',[0]],['Прошлое',[1,2,3]],['Будущее',[4]],['Формы глаголов',[5,6]]];
 const options=groups.map(([label,ids])=>'<optgroup label="'+label+'">'+ids.map(i=>'<option value="'+i+'" '+(i===theoryTopic?'selected':'')+'>'+ticketTenses[i]+'</option>').join('')+'</optgroup>').join('');
 view.innerHTML=mainTitle('Теория спряжений','Выберите тему, чтобы посмотреть правило, пример и формы по лицам.')+'<div class="controls"><label>Тема <select id="lesson">'+options+'</select></label><button class="secondary" id="irregular" aria-expanded="false" aria-controls="irregularbody">Таблица неправильных глаголов</button></div><section id="irregularbody" class="panel" hidden></section><section class="panel practice" id="lessonbody"></section>';
 function show(){
  const n=Number($('#lesson').value),l=theoryLessons[n],words=['hablar','comer','vivir'];
  theoryTopic=n;
  $('#irregularbody').hidden=true;$('#lessonbody').hidden=false;$('#irregular').setAttribute('aria-expanded','false');
  $('#lessonbody').innerHTML='<div class="eyebrow">'+l.symbol+' '+ticketTenses[n]+'</div><h2 class="lesson-title">'+l.when+'</h2><p>'+l.rule+'</p><div class="example"><strong lang="es">'+l.example+'</strong>'+sound(l.example)+'<p>'+l.translation+'</p></div>'+conjugationTable(words,words.map(title=>({title,t:n})))+'<p class="sub">'+l.tip+'</p><button id="trylesson" class="primary">Потренироваться '+icon('arrow')+'</button>';
  $('#trylesson').onclick=()=>{
   firstTheoryTicket=['ticket',words[rand(words.length)],n,rand(persons.length)];
   location.hash='tickets';
  };
 }
 $('#irregular').onclick=()=>{
  const body=$('#irregularbody'),open=body.hidden;
  if(open&&!body.children.length)body.innerHTML=irregularTable();
  body.hidden=!open;$('#lessonbody').hidden=open;
  $('#irregular').setAttribute('aria-expanded',String(open));
 };
 $('#lesson').onchange=show;show();
}
function verbCardQuestion(){
 const deck=db.verbDeck||{},clock=db.verbReviews||0;
 const available=ticketWords.filter(v=>!recent.slice(-2).includes('verb.'+v));
 const due=available.filter(v=>deck[v]&&deck[v].due<=clock);
 const unseen=available.filter(v=>!deck[v]);
 let pool=unseen;
 if(due.length&&(!unseen.length||Math.random()<0.65))pool=due;
 if(!pool.length){
  const earliest=Math.min(...available.map(v=>deck[v].due));
  pool=available.filter(v=>deck[v].due===earliest);
 }
 return ['verb',pool[rand(pool.length)]];
}
function nounQuestion(){
 const deck=db.deck||{};
 const clock=Object.values(deck).reduce((sum,card)=>sum+card.count,0);
 const available=nouns.map((_,i)=>i).filter(i=>!recent.slice(-2).includes('no.'+i));
 const due=available.filter(i=>deck[i]&&deck[i].due<=clock);
 const unseen=available.filter(i=>!deck[i]);
 let pool=unseen;
 if(due.length&&(!unseen.length||Math.random()<0.65))pool=due;
 if(!pool.length){
  const earliest=Math.min(...available.map(i=>deck[i].due));
  pool=available.filter(i=>deck[i].due===earliest);
 }
 return ['no',pool[rand(pool.length)]];
}
function markNoun(i,ok){
 const deck=db.deck||={},card=deck[i]||={count:0,level:0};
 card.count++;card.level=ok?Math.min(5,card.level+1):0;
 card.due=Object.values(deck).reduce((sum,c)=>sum+c.count,0)+(ok?4*2**card.level:2);
}
function details(x){
 const [kind,i,n,p]=x;
 if(kind==='verb'){
  const cue=verbCues[i],entry=extraLex.get(i),symbol=cue?.symbol||entry[1];
  const ru=cue?verbs.find(([v])=>v===i)[1]:entry[0].replaceAll('_',' ');
  return {es:i,ru,symbol,image:ticketImage(i,symbol),note:'Presente · yo '+ticketForm(i,0,0)};
 }
 if(kind==='no'){
  const [es,ru,plural,symbol]=nouns[i];
  return {prompt:ru,es,ru,note:(es.startsWith('el ')?'Мужской':'Женский')+' род · мн. ч. '+plural,image:i,symbol};
 }
 if(kind==='tr'){
  const pair=sentences[i],[image,symbol,note]=phraseCues[i];
  return {prompt:pair[n?0:1].split('|')[0],opts:pair[n?1:0].split('|'),label:n?'Переведите на русский':'Переведите на испанский',es:pair[0].split('|')[0],ru:pair[1].split('|')[0],image,symbol,note};
 }
}
function feedback(a,status,ok,extra=''){
 return '<div class="feedback '+(ok?'':'bad')+'"><strong>'+status+'</strong>'+ (extra?'<p>'+esc(extra)+'</p>':'')+'<p><b lang="es">'+esc(a.es)+'</b>'+sound(a.es)+'</p><p>Перевод · '+esc(a.ru)+'</p><p class="breakdown">Разбор · '+esc(a.note)+'</p></div>';
}
function applyStudyEvent(event){
 const daily=db.days[event.study_day]||={n:0,ok:0,sec:0};
 if(event.seconds){daily.sec+=event.seconds;return}
 const q=event.question,ok=event.correct;
 daily.n++;if(ok){daily.ok++;delete db.errors[qid(q)]}else db.errors[qid(q)]=q;
 if(q[0]==='verb'){
  const deck=db.verbDeck||={},card=deck[q[1]]||={level:0};
  db.verbReviews=(db.verbReviews||0)+1;
  card.level=ok?Math.min(6,card.level+1):0;
  card.due=db.verbReviews+(ok?8*2**card.level:2);
 }
 if(q[0]==='no')markNoun(q[1],ok);
 if(q[0]==='ticket'){
  const state=db.tickets||={attempts:0,correct:0,reviews:{}};
  state.attempts++;
  const id=q.slice(1).join('.');
  if(ok){state.correct++;delete state.reviews[id]}else state.reviews[id]=state.attempts+2;
 }
}
function advancePractice(){
 if(page==='daily'&&lessonSeconds>=lessonMinutes*60){finishLesson();return}
 newQ();
 practice();
 const control=$('#ans')||$('#flip');
 control?.focus();
}
function nextButton(){
 $('#result').insertAdjacentHTML('beforeend','<div class="actions"><button class="primary" id="next">Дальше '+icon('arrow')+'</button></div>');
 $('#next').focus();$('#next').onclick=advancePractice;
}
function flashcard(a){
 view.insertAdjacentHTML('beforeend','<section class="panel practice flash">'+(page==='daily'?'<div class="timer" id="timer"></div>':'')+picture(a.image,a.symbol)+'<h2 class="prompt">'+a.ru+'</h2><button class="primary" id="flip">Показать ответ</button><div id="result" aria-live="polite"></div></section>');
 $('#flip').onclick=()=>{
  $('#flip').hidden=true;
  $('#result').innerHTML='<div class="feedback"><p><b lang="es">'+esc(a.es)+'</b>'+sound(a.es)+'</p><p class="breakdown">'+esc(a.note)+'</p></div><div class="actions" id="rating"><button class="secondary" id="again">Ещё повторить</button><button class="primary" id="known">Помню</button></div>';
  $('#known').focus();
  async function rate(ok){if(checked)return;checked=true;const item=q;if(!await Sync.answer(item,ok)){if(q===item)checked=false;return}if(q===item)advancePractice()}
  $('#known').onclick=()=>rate(true);$('#again').onclick=()=>rate(false);
 };updateClock();
}
function finishLesson(){live=false;view.innerHTML=mainTitle('Урок завершён!','Вы выполнили занятие на '+lessonMinutes+' минут.')+metrics(today())+'<div class="actions"><a class="secondary" href="#home">На старт</a></div>'}
