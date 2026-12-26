const $=s=>document.querySelector(s),main=$('main'),key='econom-v1',letters='АБВГ'
let db=JSON.parse(localStorage.getItem(key)||'{"fav":[],"runs":{}}'),v,j,r,timer
function save(){localStorage.setItem(key,JSON.stringify(db))}
function esc(s){let e=document.createElement('span');e.textContent=s;return e.innerHTML}
function go(s){if(location.hash==='#'+s)render();else location.hash=s}
function action(s,fn){return '<button class="link" onclick="'+fn+'">'+s+'</button>'}
function link(i,k){return '#q/'+i+'/'+k}
function score(x){return Object.values(x?.scores||{}).reduce((a,b)=>a+b,0)}
function render(){
collectPapers();clearInterval(timer);scrollTo(0,0);$('nav').classList.remove('open')
let [tab,a,b]=location.hash.slice(1).split('/')
$('.returnHome').hidden=!tab||tab==='home'
if(!tab||tab==='home'){Object.keys(filters).forEach(k=>filters[k]='');batch=24}
$('#clock').textContent='ВсОШ　/　11 класс'
document.querySelectorAll('nav a').forEach(l=>l.classList.toggle('active',l.hash==='#'+(['stars','stats','years','bank','errors'].includes(tab)?tab:tab==='personal'?'stats':tab==='retry'?'errors':tab==='exam'?'years':tab==='study'?'bank':'home')))
if(tab==='personal')return renderPersonal(a)
if(tab==='years')return showYears(a)
if(tab==='exam')return runYear(a,b)
if(tab==='regional'){Object.keys(filters).forEach(k=>filters[k]='');filters.stage=stageNames[0];batch=24;history.replaceState(null,'','#bank');return render()}
if(tab==='errors')return reviewList(a)
if(tab==='retry')return study(+a,topicKey(b))
if(tab==='bank'){
 if(topicKey(a)!=='all'){Object.keys(filters).forEach(k=>filters[k]='');filters.topic=topics[a];batch=24;history.replaceState(null,'','#bank')}
 return catalog()
}
if(tab==='study')return study(+a)
if(tab==='q'&&sets[a]?.[b]&&/^\d+$/.test(a+b)){v=+a;j=+b;question();return}
let stats=tab==='stats',stars=tab==='stars'
let rows=sets.map((set,i)=>{let x=db.runs[i],count=Object.keys(x?.scores||{}).length
if(stars)return set.map((z,k)=>db.fav.includes(z.id)?'<a class="row" href="'+link(i,k)+'"><b>Задание № '+z.id+'</b><span>Вариант '+(i+1)+'</span><span>Часть '+(1+Math.floor(k/5))+'</span><i>Открыть</i></a>':'').join('')
return '<a class="row" href="'+link(i,x?.last||0)+'"><b>Вариант '+(i+1)+'</b><span>'+(x?count+' из 18':'18 заданий')+'</span><span>'+'180 минут'+'</span><i>'+(stats?score(x)+' / 100':x?.end?'Итоги':x?'Продолжить':'Начать')+'</i></a>'}).join('')
if(stars)rows+=bonusStars()
if(stats){main.innerHTML=progressOverview()+'<div class="list">'+rows+'</div><div class="tools">'+action('Скачать прогресс','backup()')+action('Восстановить из файла','choose()')+'</div>';drawDays();return}
main.innerHTML=(stars?'':$('#hero').innerHTML)+'<div class="between"><h2>'+(stars?'Избранное':'Все варианты · '+sets.length)+'</h2><p>'+(stars?'Отмеченные задания':'4 части　·　18 заданий　·　180 минут　·　100 баллов')+'</p></div><div class="list">'+(rows||'<p class="notice">В задании нажмите «В избранное», чтобы вернуться к нему позже.</p>')+'</div>'
if(stars)return
$('.list').insertAdjacentHTML('beforebegin','<div class="paperJump"><label for="paperNumber">К варианту</label><select id="paperNumber" aria-label="Номер тренировочного варианта">'+sets.map((_,i)=>'<option value="'+i+'">№ '+(i+1)+'</option>').join('')+'</select><a class="link" id="openPaper" href="'+link(0,db.runs[0]?.last||0)+'">Открыть →</a><a href="#bank" id="paperBank" class="link">Задания варианта без таймера →</a></div>')
const paperNumber=$('#paperNumber')
paperNumber.onchange=()=>$('#openPaper').href=link(paperNumber.value,db.runs[paperNumber.value]?.last||0)
$('#paperBank').onclick=()=>{Object.keys(filters).forEach(k=>filters[k]='');filters.variant=String(+paperNumber.value+1);filters.stage=stageNames[2];batch=24}
let first=Object.keys(db.runs).filter(i=>!db.runs[i].end).sort((a,b)=>db.runs[b].at-db.runs[a].at)[0]??Math.max(0,sets.findIndex((_,i)=>!db.runs[i]))
paperNumber.value=first;paperNumber.onchange()
$('#start').href=link(first,db.runs[first]?.last||0);$('#start').textContent=(db.runs[first]?.end?'Итоги варианта ':db.runs[first]?'Продолжить вариант ':'Начать вариант ')+(+first+1)
enableBook()
$('.hero').insertAdjacentHTML('afterend','<section class="archiveJump"><h3>Региональный этап ВсОШ</h3><a href="#regional">Все 150 заданий</a>'+yearPicker(25)+'<a id="annual" href="#years/25">К варианту года →</a></section>')
$('.archiveJump').insertAdjacentHTML('afterend',variantPanel())
$('#season').onchange=e=>$('#annual').href='#years/'+e.target.value
$('#start').insertAdjacentHTML('afterend','<a class="bankLink" href="#bank">Выбрать задания по фильтрам →</a>')
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
let scene=$('.scene'),book=$('.book')
scene.onpointermove=e=>{let p=scene.getBoundingClientRect();book.style.setProperty('--x',20-20*(e.clientY-p.top)/p.height+'deg');book.style.setProperty('--y',-29+25*(e.clientX-p.left)/p.width+'deg')}
scene.onpointerleave=()=>book.removeAttribute('style')}
}
function question(){
r=db.runs[v]??={scores:{},draft:{},start:Date.now()}
r.last=j;r.at=Date.now();save()
let z=sets[v][j],val=r.draft[j]||'',multi=j>=5,full=j>=15,checked=j in r.scores,locked=checked||r.end
let menu='<aside><h3>Задания</h3>'+[0,5,10,15].map((n,i)=>'<br>Часть '+(i+1)+'<div class="nums">'+sets[v].slice(n,n+5).map((u,k)=>'<a class="'+(n+k===j?'active':n+k in r.scores?'done':'')+'" href="'+link(v,n+k)+'">'+(n+k+1)+'</a>').join('')+'</div>').join('')+action(r.end?'Начать заново':'Завершить вариант',r.end?'restart()':'finish()')+'</aside>'
let inputs=z.opts.length?z.opts.map((s,i)=>'<label class="choice"><input name="ans" type="'+(multi?'checkbox':'radio')+'" value="'+letters[i]+'" '+(val.includes(letters[i])?'checked':'')+'><span>'+letters[i]+'</span>'+esc(s)+'</label>').join(''):full?'<textarea aria-label="Решение">'+esc(val)+'</textarea>':'<input aria-label="Ответ" placeholder="Число, дробь или процент">'
main.innerHTML='<div class="between"><a href="#home">←　Вариант '+(v+1)+'</a>Задание '+(j+1)+' из 18</div><details class="mobile"><summary>Все задания</summary>'+menu+'</details>'+(r.end?'<div class="notice">Вариант завершён. '+score(r)+' из 100 баллов.　'+action('Начать заново','restart()')+'</div>':'')+'<div class="layout">'+menu+'<article><div class="between"><small>№ '+z.id+'　/　'+(full?20:j<5?2:3)+' балл'+(full?'ов':'а')+'</small>'+action(db.fav.includes(z.id)?'★ В избранном':'☆ В избранное','star()')+'</div><h2>'+esc(z.q).replace(/ ([абвг]\))/g,'\n$1')+'</h2><p>'+(full?'Запишите решение и сравните с разбором':j>=10?'Краткий ответ':multi?'Выберите все верные ответы':'Выберите один ответ')+'</p><form>'+inputs+'</form><div id="result"></div><div class="between">'+(!locked?'<button class="cta" onclick="check()">'+(full?'Сверить решение':'Проверить')+'</button>':'')+action(j===17?(r.end?'К вариантам':'Завершить'):locked?'Дальше →':'Пропустить',j===17?(r.end?'go(\'home\')':'finish()'):'go(\'q/'+v+'/'+(j+1)+'\')')+'</div></article></div>'
if(j>=10&&!full)$('form input').value=val
$('form').oninput=()=>{r.draft[j]=j<10?[...document.querySelectorAll('form :checked')].map(e=>e.value).join(''):$('form').elements[0].value;save()}
$('form').onsubmit=e=>{e.preventDefault();if(!locked)check()}
if(locked){for(let el of $('form').elements)el.disabled=true;reportAnswer($('#result'),z,full?null:!!r.scores[j],(checked?'':'Без ответа · ')+(r.scores[j]||0)+' б.')}
if(checked&&outcome(z)?.ok===false)$('#result .notice').insertAdjacentHTML('beforeend','<a class="retryLink" href="#errors">В работе над ошибками →</a>')
if(!r.end){timer=setInterval(tick,1000);tick()}
}
function tick(){let s=10800-Math.floor((Date.now()-r.start)/1000);if(s<=0){finish(true);return}$('#clock').textContent=new Date(s*1000).toISOString().slice(11,19)}
function num(s){let a=s.trim().replace(/,/g,'.').replace(/−/g,'-').replace(/\s/g,'');if(!/^-?(?:\d+(?:\.\d*)?|\.\d+)(?:\/\d+)?%?$/.test(a))return NaN;let [x,y=1]=a.replace('%','').split('/');return x/y/(a.endsWith('%')?100:1)}
function check(){
let s=(r.draft[j]||'').trim(),z=sets[v][j]
if(!s)return alert('Сначала дайте ответ.')
if(j>=15){$('#result').innerHTML='<details class="explain" open><summary>Разбор решения</summary>'+lessonHTML(z)+'</details><label>Самооценка от 0 до 20<input id="points" type="number" min="0" max="20"></label>'+action('Сохранить баллы','grade()');$('#result').scrollIntoView({block:'start'});return}
if(j>=10&&!Number.isFinite(num(s)))return alert('Введите число, дробь или процент.')
r.scores[j]=(j<10?s===z.a:matchShort(z,s))?(j<5?2:3):0;record(z,!!r.scores[j]);render();$('#result').scrollIntoView({block:'start'})
}
function grade(){let x=$('#points').valueAsNumber;if(Number.isInteger(x)&&x>=0&&x<=20){r.scores[j]=x;record(sets[v][j],x===20);render()}else alert('Введите целое число от 0 до 20')}
function star(){let id=sets[v][j].id;db.fav=db.fav.includes(id)?db.fav.filter(x=>x!==id):db.fav.concat(id);render()}
function finish(auto){if(auto||confirm('Завершить вариант? Непроверенные ответы не принесут баллов.')){r.end=true;save();render()}}
function restart(){if(confirm('Заменить текущую попытку новой?')){delete db.runs[v];save();go('q/'+v+'/0')}}
function backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(db)],{type:'application/json'}));a.download='econom.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function choose(){let f=document.createElement('input');f.type='file';f.accept='.json';f.onchange=async()=>{try{let x=JSON.parse(await f.files[0].text());if(!Array.isArray(x.fav)||!x.runs||typeof x.runs!=='object')throw Error()
for(let [k,u] of Object.entries(x.runs)){if(!/^(0|[1-9]\d*)$/.test(k)||!sets[k]||!Number.isInteger(u.last)||!sets[k][u.last]||!Number.isFinite(u.start)||!u.scores||!u.draft||Object.values(u.draft).some(v=>typeof v!=='string')||Object.values(u.scores).some(v=>!Number.isInteger(v)))throw Error()}
if(x.papers){for(let [id,p] of Object.entries(x.papers)){let [y,t]=id.split('-')
if(!/^(19|2[0-5])-[01]$/.test(id)||!Number.isFinite(p.until)||!Number.isInteger(p.pos)||!paper(y,+t).items[p.pos]||!p.values||!p.grades||Object.values(p.values).some(s=>typeof s!=='string')||Object.values(p.grades).some(n=>!Number.isInteger(n)||n<0||n>30))throw Error()}}
if(x.study&&Object.values(x.study).some(z=>typeof z.s!=='string'))throw Error()
if(confirm('Заменить прогресс данными из файла?')){db=x;restoreProgress();save();render()}}catch{alert('Файл не подходит для этой версии ECONOM.')}};f.click()}
$('#menu').onclick=()=>$('nav').classList.toggle('open');window.onhashchange=()=>{document.querySelector('dialog')?.close();render()}




