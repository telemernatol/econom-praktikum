const docs={"19":["https://vos.olimpiada.ru/upload/files/Arhive_tasks/2019-20/region/econ/tasks-econ-10-11-tur1-reg-19-20.pdf","https://vos.olimpiada.ru/upload/files/Arhive_tasks/2019-20/region/econ/ans-econ-10-11-tur1-reg-19-20.pdf","https://vos.olimpiada.ru/upload/files/Arhive_tasks/2019-20/region/econ/tasks-econ-10-11-tur2-reg-19-20.pdf","https://vos.olimpiada.ru/upload/files/Arhive_tasks/2019-20/region/econ/ans-econ-10-11-tur2-reg-19-20.pdf"],"20":["https://vos.olimpiada.ru/upload/files/Arhive_tasks/2020-21/reg/econ/tasks-econ-11-tur1-reg-20-21.pdf","https://vos.olimpiada.ru/upload/files/Arhive_tasks/2020-21/reg/econ/sol-econ-11-tur1-reg-20-21.pdf","https://vos.olimpiada.ru/upload/files/Arhive_tasks/2020-21/reg/econ/tasks-econ-11-tur2-reg-20-21.pdf","https://vos.olimpiada.ru/upload/files/Arhive_tasks/2020-21/reg/econ/sol-econ-11-tur2-reg-20-21.pdf"],"21":["https://vos.olimpiada.ru/upload/files/Arhive_tasks/2021-22/reg/econ/tasks-econ-11-reg-21-22.pdf","https://vos.olimpiada.ru/upload/files/Arhive_tasks/2021-22/reg/econ/sol-econ-11-reg-21-22.pdf","https://iloveeconomics.ru/sites/default/files/olimp/region/2022/region_2022_problems_11_22800.pdf","https://storage.yandexcloud.net/olympmo/news_img/training/econ/olymp/reg_2021_2022/ans-econ-11-tur2-reg-2022.pdf"],"22":["https://vos.olimpiada.ru/upload/files/Arhive_tasks/2022-23/reg/econ/tasks-econ-11-reg-22-23.pdf","https://vos.olimpiada.ru/upload/files/Arhive_tasks/2022-23/reg/econ/sol-econ-11-reg-22-23.pdf"],"23":["https://vos.olimpiada.ru/upload/files/Arhive_tasks/2023-24/reg/econ/tasks-econ-11-reg-23-24.pdf","https://vos.olimpiada.ru/upload/files/Arhive_tasks/2023-24/reg/econ/sol-econ-11-reg-23-24.pdf"],"24":["https://vos.olimpiada.ru/upload/files/Arhive_tasks/2024-25/reg/econ/tasks-econ-11-reg-24-25.pdf","https://vos.olimpiada.ru/upload/files/Arhive_tasks/2024-25/reg/econ/anskrit-econ-11-reg-24-25.pdf"],"25":["https://vos.olimpiada.ru/upload/files/Arhive_tasks/2025-26/reg/econ/tasks-econ-11-reg-25-26.pdf","https://vos.olimpiada.ru/upload/files/Arhive_tasks/2025-26/reg/econ/sol-econ-11-reg-25-26.pdf"]}
const grids={
19:['2 1 2 2 2 4 3 3 2 3 234 123 1234 134 123 30 56 0 0.375 35','11111222222333344444'],
20:['1 2 2 2 2 4 1 3 3 3 4 123 23 24 134 100 64 -0.25 20 2000','11111222223333344444'],
21:['2 2 1 2 2 1 2 4 1 4 12 3 123 14 34 10 120 13200 3 236','11111222223333444444'],
22:['1 2 1 1 2 4 1 1 2 4 1234 123 124 234 34 50 0.19 400 6 2','11111222223333444444'],
23:['4 3 4 3 1 14 13 34 14 134 10 91 80 9 32','111112222233333445'],
24:['4 2 3 3 4 14 4 34 24 234 0.3 627 400 2 0.8','111222233334444556'],
25:['4 2 3 4 3 124 24 4 12 34 4 1200 150 493 3600','111122233344444566']}
const seasons=Object.keys(grids).reverse(),season=y=>'20'+y+'/'+(+y+1)
function paper(y,t){
let old=y<23,essay=old&&t===1,answers=grids[y][0].split(' '),url=docs[y][essay&&y!=22?2:0],sol=docs[y][essay&&y!=22?3:1]
let mins=old?(essay?140:90):180
let items=Array.from({length:essay?4:old?20:18},(_,i)=>{
let g=Math.floor(i/5),type=essay||!answers[i]?'long':g===(old?3:2)?'number':g===(old?2:1)?'many':'one'
return {percent:(!essay&&((y==19&&i===15)||(y==20&&[16,18].includes(i))||(y==21&&i===15)||(y==23&&[10,13].includes(i))||(y==24&&i===13))),no:essay?String(5+i):1+g+'.'+(1+i%5),type,points:essay?30:(old?[1,3,5,7]:[2,3,3,20])[g],answer:essay?null:answers[i],page:essay?(y==22?6:2)+Math.floor(i/2):+grids[y][1][i],len:old&&!g?2:4}
})
return {url,sol,mins,items,firstPage:essay&&y==22?5:1}}
function yearPicker(y){return '<select id="season" aria-label="Учебный год">'+seasons.map(a=>'<option value="'+a+'" '+(a==y?'selected':'')+'>'+season(a)+'</option>').join('')+'</select>'}
function showYears(y){
if(!seasons.includes(String(y)))y=seasons[0]
main.innerHTML='<div class="between"><h2>Региональный этап</h2>'+yearPicker(y)+'</div><p>ВсОШ по экономике · 11 класс · Полные материалы и бланки ответов</p><section class="years"></section><p>Таймер идёт и при закрытой вкладке. Ответы сохраняются в этом браузере. Полные условия загружаются из архива при подключении к интернету.</p>'
$('#season').onchange=e=>go('years/'+e.target.value)
for(let t of y<23?[0,1]:[0]){
let p=paper(y,t),x=db.papers?.[y+'-'+t],blocked=t&&!db.papers?.[y+'-0']?.end
if(t&&db.papers?.[y+'-0']?.until<=Date.now())blocked=false
let el=document.createElement('section');el.className='yearCard'
el.innerHTML='<small>'+season(y)+'　/　'+(y<23?'Тур '+(t+1):'Единый тур')+'</small><h3>'+(y<23?t?'Развёрнутые задачи':'Тест и краткие ответы':'Полный вариант')+'</h3><p>'+p.mins+' минут · '+p.items.length+' '+(t?'задачи':'заданий')+' · '+(t?120:y<23?80:100)+' баллов</p><button class="cta" '+(blocked?'disabled':'')+'>'+(blocked?'После первого тура':!x?'Начать тур':x.end||x.until<=Date.now()?'Результаты':'Продолжить')+'</button><a class="link" target="_blank" rel="noopener" href="'+p.url+'#page='+p.firstPage+'">Оригинал заданий ↗</a>'
$('.years').append(el)
el.querySelector('button').onclick=()=>{db.papers??={};db.papers[y+'-'+t]??={until:Date.now()+p.mins*60000,values:{},grades:{},pos:0};save();go('exam/'+y+'/'+t)}
}
if(db.papers?.[y+'-0']){let btn=document.createElement('button');btn.className='link';btn.textContent='Начать год заново';btn.onclick=()=>{if(confirm('Удалить ответы и баллы за этот учебный год?')){delete db.papers[y+'-0'];delete db.papers[y+'-1'];save();render()}};main.append(btn)}
}
function rightValue(q,s){
if(!s)return false
if(q.type!=='number')return q.answer===s
return numericMatch(q.answer,s,q.percent)}
function runYear(y,t){
let x=db.papers?.[y+'-'+t]
if(!seasons.includes(y)||!['0','1'].includes(t)||!x||t==='1'&&y>=23)return showYears(y)
t=Number(t)
const p=paper(y,t),items=p.items
if(Date.now()>=x.until){x.end=true;save()}
if(x.end&&!x.reviewed)collectPapers()
function points(q,i){return q.type==='long'?Number(x.grades[i]||0):rightValue(q,x.values[i])?q.points:0}
main.innerHTML='<div class="between examHead"><a href="#years/'+y+'">← '+season(y)+(y<23?' · Тур '+(t+1):'')+'</a><a class="link" target="_blank" rel="noopener" id="pdfLink">Источник ↗</a>'+(x.end?'<button id="seeReview">К разбору ↓</button>':'<button id="submitTour">Сдать тур</button>')+'</div><div id="summary"></div><div class="exam"><section><div id="paper"></div></section><section class="blank"><h3>Бланк ответов</h3><div id="grid"></div><div id="field"></div></section></div>'
let page=0
function summary(){
if(!x.end)return
let sum=items.reduce((a,q,i)=>a+points(q,i),0),max=items.reduce((a,q)=>a+q.points,0)
let pending=items.filter((q,i)=>q.type==='long'&&x.grades[i]==null).length
let first=db.papers[y+'-0']
if(t&&first){sum+=paper(y,0).items.reduce((a,q,i)=>a+(rightValue(q,first.values[i])?q.points:0),0);max+=80}
$('#summary').innerHTML='<div class="notice"><a class="retryLink" href="#errors">Работа над ошибками →</a>'+(t?'За оба тура':'Баллы')+'　<b>'+sum+' / '+max+'</b>'+(pending?'　·　Осталось оценить по критериям: '+pending:'')+(y<23&&!t?'　<a class="link" href="#years/'+y+'">Перейти ко второму туру →</a>':'')+'</div>'}
function grid(){
$('#grid').innerHTML=items.map((q,i)=>'<button data-idx="'+i+'" class="'+(x.pos===i?'current':x.end&&q.type!=='long'&&!points(q,i)?'miss':x.values[i]?'filled':'')+'">'+q.no+'</button>').join('')
summary()}
function draw(){
let i=x.pos,q=items[i],s=x.values[i]||''
grid()
{page=q.page
let path=p.url+'#page='+page+'&view=FitH'
$('#pdfLink').href=path;let z=real.find(z=>z.y===y&&z.t===t&&z.i===i)
$('#paper').innerHTML='<small>'+z.topic+' · '+z.level+'</small><h3>'+esc(z.q)+'</h3><div id="full"></div>'
showOriginal($('#full'),z);if(x.end){addReview($('#paper'),z);$('#seeReview').onclick=()=>$('.worked').scrollIntoView({block:'start'})}}
let many=q.type==='many',long=q.type==='long',numeric=q.type==='number'
let html=long?'<textarea aria-label="Решение" placeholder="Запишите решение по пунктам"></textarea>':numeric?'<input type="text" aria-label="Краткий ответ" placeholder="Число, дробь или процент">':'<div class="examOpts">'+Array.from({length:q.len},(_,k)=>'<label><input type="'+(many?'checkbox':'radio')+'" name="reply" value="'+(k+1)+'" '+(s.includes(k+1)?'checked':'')+'>'+(k+1)+'</label>').join('')+'</div>'
$('#field').innerHTML='<small>№ '+q.no+' · '+(long?'Решение':numeric?'Краткий ответ':many?'Все верные':'Один ответ')+' · '+q.points+' б.</small><div id="entry">'+html+'</div>'+(numeric?'<p class="hint">Знак % переводит число в долю. Можно использовать десятичную запятую или дробь.</p>':'')+(x.end?long?'<label>Самооценка по критериям, 0–'+q.points+'<input id="grade" type="number" min="0" max="'+q.points+'"></label>':'<p class="notice">Ответ по ключу — '+q.answer+'　·　'+points(q,i)+' б.</p>':'')+'<div class="between"><button id="back" '+(!i?'disabled':'')+'>← Назад</button><button id="forward" class="link">'+(i<items.length-1?'Дальше →':x.end?'К годам':'Сдать тур')+'</button></div>'
let entry=$('#entry')
if(long||numeric)entry.firstChild.value=s
entry.querySelectorAll('input,textarea').forEach(el=>el.disabled=!!x.end)
entry.oninput=()=>{if(x.end||Date.now()>=x.until)return tickYear()
x.values[i]=long||numeric?entry.firstChild.value:[...entry.querySelectorAll(':checked')].map(e=>e.value).join('');save();grid()}
if(x.end&&!long){
let right=rightValue(q,s)
markAnswers(entry,q.answer,right)
let note=$('#field .notice')
note.classList.add(right?'good':'bad')
note.textContent=(s?(right?'✓ Верно':'× Неверно'):'Без ответа')+' · '+points(q,i)+' б.\nПравильный ответ: '+(many?[...q.answer].join(', '):q.answer+(q.percent?'%':''))}
if($('#grade')){
 const el=$('#grade'),z=real.find(z=>z.y===y&&z.t===t&&z.i===i)
 el.value=x.grades[i]??''
 el.oninput=e=>{
  const n=e.target.valueAsNumber
  if(!Number.isInteger(n)||n<0||n>q.points)return
  x.grades[i]=n
  if(s.trim()){
   x.beforeGrade??={}
   if(!(i in x.beforeGrade))x.beforeGrade[i]=outcome(z)||null
   const prev=x.beforeGrade[i]
   const key=dayKey()
   x.dayBefore??={}
   if(x.dayBefore[i]?.key!==key)x.dayBefore[i]={key,value:db.days?.[key]?.[z.id]??null}
   const day=(db.days??={})[key]??={}
   day[z.id]=x.dayBefore[i].value
   logDay(z,n===q.points)
   db.progress[z.id]={ok:n===q.points,missed:n!==q.points||!!prev?.missed}
  }
  save();updateBadge();summary()
 }
 el.onchange=()=>{
  if(el.value.trim())return
  delete x.grades[i]
  if(x.beforeGrade&&i in x.beforeGrade){
   if(x.beforeGrade[i])db.progress[z.id]=x.beforeGrade[i]
   else delete db.progress[z.id]
   delete x.beforeGrade[i]
   const last=x.dayBefore?.[i]
   if(last&&db.days?.[last.key]){
     if(last.value==null)delete db.days[last.key][z.id]
     else db.days[last.key][z.id]=last.value
     delete x.dayBefore[i]
   }
  }
  save();updateBadge();summary()
 }
}
$('#back').onclick=()=>shift(i-1);$('#forward').onclick=()=>i+1<items.length?shift(i+1):x.end?go('years/'+y):finishYear()
}
function shift(i){x.pos=i;save();draw()}
function finishYear(force=false){if(!force&&!confirm('Завершить тур? После сдачи ответы нельзя изменить.'))return
x.end=true;collectPapers();save();render()}
function tickYear(){let n=x.until-Date.now();if(n<=0)return finishYear(true)
$('#clock').textContent=new Date(Math.ceil(n/1000)*1000).toISOString().slice(11,19)}
$('#grid').onclick=e=>{if(e.target.dataset.idx!=null)shift(+e.target.dataset.idx)}
if(!x.end){$('#submitTour').onclick=()=>finishYear();timer=setInterval(tickYear,500);tickYear()}else $('#clock').textContent='Тур сдан'
draw()}
