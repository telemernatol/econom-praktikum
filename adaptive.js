// Calendar days in the browser's local time zone, including across clock changes.
function dayKey(date=new Date()){
  return [date.getFullYear(),date.getMonth()+1,date.getDate()].map(n=>String(n).padStart(2,'0')).join('-')
}
function pastDays(n){
  const end=new Date()
  end.setHours(12,0,0,0)
  return Array.from({length:n},(_,i)=>new Date(end.getFullYear(),end.getMonth(),end.getDate()-n+1+i,12))
}
function logDay(z,ok,date=new Date()){
  if(typeof ok!=='boolean')return
  const days=db.days??={}
  const day=days[dayKey(date)]??={}
  // One task per day. 0 = incorrect, 1 = correct, 2 = corrected that day.
  day[z.id]=ok?([0,2].includes(day[z.id])?2:1):0
}
function dailyCount(date,ids){
  const day=db.days?.[dayKey(date)]||{}
  const entries=ids?Object.keys(day).filter(id=>ids.has(+id)).map(id=>day[id]):Object.values(day)
  const total=entries.length,good=entries.filter(Boolean).length
  return {date,total,good,bad:total-good,rate:total?Math.round(good/total*100):null}
}
function displayDate(date){
  return date.toLocaleDateString('ru-RU',{day:'numeric',month:'long'})
}
function describeDay(d){
  return displayDate(d.date)+' · '+(d.total?`Верно ${d.good} из ${d.total} · Ошибок ${d.bad} · Точность ${d.rate}%`:'Нет проверенных заданий')
}
let graphPeriod=7,graphTopic='all'
function drawDays(n=graphPeriod,k=graphTopic){
  graphPeriod=n
  graphTopic=topicKey(k)
  const panel=$('#calendar')
  const topic=topics[graphTopic]
  const ids=topic?new Set(bank.filter(z=>z.topic===topic).map(z=>z.id)):null
  const rows=pastDays(n).map(date=>dailyCount(date,ids))
  const peak=Math.max(1,...rows.map(r=>r.total))
  const step=Math.ceil(peak/(peak<3?peak:3))
  const max=Math.ceil(peak/step)*step
  const total=rows.reduce((s,d)=>s+d.total,0)
  const good=rows.reduce((s,d)=>s+d.good,0)
  const marks=[]
  for(let i=0;i<=max;i+=step)marks.push(`<span style="bottom:${100*i/max}%">${i}</span>`)
  const active=rows.findLastIndex(d=>d.total>0)
  const selected=active<0?n-1:active
  panel.innerHTML=`<div class="dailyTitle"><h3>Прогресс по дням</h3>
    <div class="graphTools"><label>Тема<select id="graphTopic"><option value="all">Все темы</option>${topics.map((t,i)=>`<option value="${i}" ${t===topic?'selected':''}>${t}</option>`).join('')}</select></label>
    <div class="period" aria-label="Период графика">${[7,30].map(k=>`<button aria-pressed="${n===k}" data-period="${k}">${k} дней</button>`).join('')}</div></div></div>
    <div class="dailyLegend"><span>Верно · ${good}</span><span>С ошибками · ${total-good}</span><b>${total?'Точность · '+Math.round(100*good/total)+'%':'Пока нет проверок'}</b></div>
    <div class="plot range${n}" style="--days:${n}">
      <div class="axis" aria-hidden="true">${marks.join('')}</div>
      ${rows.map((d,i)=>`<button class="dayBar" data-i="${i}" aria-label="${describeDay(d)}" aria-pressed="${i===selected}">
        <span class="column" style="height:${100*d.total/max}%">
         ${d.total?`<i style="height:${d.bad*100/d.total}%"></i>`:''}
        </span>
        <span class="dateTick">${n===7?d.date.toLocaleDateString('ru-RU',{weekday:'short'})+' '+d.date.getDate():i%5===0||i===29?dayKey(d.date).slice(5).split('-').reverse().join('.'):''}</span>
        </button>`).join('')}
    </div>
    <div class="dayReadout" role="status">${describeDay(rows[selected])}</div>
    <p class="hint">${!total?(topic?'По этой теме за выбранный период нет проверок. ':'За выбранный период нет проверок. '):''}За каждый день берём последний результат по каждому заданию. Нажмите на день, чтобы посмотреть подробности.</p>
    ${topic?`<a class="link graphBank" href="#bank/${graphTopic}">Решать задания по этой теме →</a>`:''}`
  $('#graphTopic').onchange=e=>{drawDays(n,e.target.value);$('#graphTopic').focus({preventScroll:true})}
  for(const btn of panel.querySelectorAll('[data-period]'))btn.onclick=()=>drawDays(+btn.dataset.period)
  for(const btn of panel.querySelectorAll('.dayBar')){
    const reveal=()=>{
      panel.querySelector('.dayBar[aria-pressed=true]')?.setAttribute('aria-pressed','false')
      btn.setAttribute('aria-pressed','true')
      panel.querySelector('.dayReadout').textContent=describeDay(rows[+btn.dataset.i])
    }
    btn.onclick=btn.onfocus=btn.onmouseenter=reveal
  }
}
function planVariant(){
  const last=db.personal
  const recent=pastDays(30).map(date=>db.days?.[dayKey(date)]||{})
  const rank=topics.map((topic,i)=>{
    const entries=bank.filter(z=>z.topic===topic)
    let missed=0,seen=0,open=0
    for(const z of entries){
      const p=outcome(z)
      if(!p)continue
      const marks=recent.map(day=>day[z.id]).filter(v=>v!=null)
      const failures=marks.filter(v=>v!==1).length
      // Count recurring mistakes on separate days. Preserve unresolved and undated results.
      seen+=Math.max(1,marks.length)
      missed+=Math.max(failures,!p.ok||(!marks.length&&p.missed)?1:0)
      if(!p.ok)open++
    }
    // More evidence and unresolved problems break ties between similar error rates.
    return {i,topic,entries,open,missed,seen,weight:(missed+open)/(seen+3)}
  }).filter(r=>r.entries.length)
  const weak=rank.filter(r=>r.missed).sort((a,b)=>b.weight-a.weight||b.open-a.open||b.missed-a.missed).slice(0,3)
  const groups=weak.length?weak:rank.sort((a,b)=>a.seen/a.entries.length-b.seen/b.entries.length||a.i-b.i).slice(0,5)
  const seed=(last?.round||0)+1
  const priority=z=>{
    const p=outcome(z)
    const previous=last?.ids.includes(z.id)
    return (p?.ok===false?0:!p?2:p.missed?4:6)+(previous?1:0)
  }
  for(const r of groups){
    r.used=0
    r.queue=r.entries.slice().sort((a,b)=>priority(a)-priority(b)||((a.id*73+seed*79)%293)-((b.id*73+seed*79)%293))
  }
  const ids=[]
  // Include each selected topic once, then apportion the remaining places by weight.
  while(ids.length<10){
    const choices=groups.filter(r=>r.queue.length)
    if(!choices.length)break
    const r=choices.find(r=>!r.used)||choices.sort((a,b)=>(b.weight||1)/(1+b.used)-(a.weight||1)/(1+a.used))[0]
    ids.push(r.queue.shift().id)
    r.used++
  }
  return {round:seed,ids,diagnostic:!weak.length,pos:0,answers:{},draft:{}}
}
function variantCount(x){
  const marked=x.ids.filter(id=>typeof x.answers[id]?.ok==='boolean')
  return {done:marked.length,right:marked.filter(id=>x.answers[id].ok).length}
}
function variantPanel(){
  const last=db.personal
  const resume=last&&!last.end
  const x=resume?last:planVariant()
  const labels=[...new Set(x.ids.map(id=>bank.find(z=>z.id===id).topic))]
  const {done}=variantCount(x)
  const title=x.diagnostic?'Диагностический вариант':'Персональный вариант'
  const complete=resume&&done===x.ids.length
  return `<section class="studyFocus adaptive"><div><small>${resume?'Проверено '+done+' из '+x.ids.length:'Подбор по статистике · Заданий '+x.ids.length}</small>
    <h3>${title}</h3>
    <p>${x.diagnostic?'Пока нет тем с ошибками. Начните со смешанного варианта, чтобы получить персональный подбор.':labels.join(' · ')}</p>
    ${!x.diagnostic?'<p class="hint">Учитываем ошибки за последние 30 дней и сохранённые результаты. Сначала даём задания с ошибками, затем новые по тем же темам.</p>':''}</div>
    <div class="variantActions"><a href="${complete?'#personal/result':'#personal'}" class="cta">${complete?'К итогам варианта':resume?'Продолжить вариант':last?'Новый вариант':'Начать вариант'}</a>
    ${last?.end?'<a class="link" href="#personal/result">Последний результат →</a>':''}</div></section>`
}
function beginPersonal(){
  db.personal=planVariant()
  save()
}
function renderPersonal(page){
  if(!db.personal||(db.personal.end&&page==null))beginPersonal()
  const x=db.personal
  const {done,right}=variantCount(x)
  const count=x.ids.length
  if(page==='result'){
    const missing=x.ids.findIndex(id=>typeof x.answers[id]?.ok!=='boolean')
    main.innerHTML=`<section class="progressHead"><div><small>Вариант № ${x.round}</small><h2>${x.end?'Результат':'Итоги варианта'}</h2></div><a class="link" href="#stats">К статистике →</a></section>
      <div class="totals"><div><strong>${done} / ${count}</strong>Проверено</div><div><strong>${right}</strong>Верно</div>
      <a href="#errors"><strong>${done-right}</strong>С ошибками ↗</a><div><strong>${done?Math.round(right/done*100)+'%':'—'}</strong>Точность</div></div>
      <div class="between">${!x.end?`${missing!==-1?`<a class="link" href="#personal/${missing}">К непроверенным заданиям →</a>`:''}<button class="cta" id="closePersonal">Завершить вариант</button>`:'<a class="cta" href="#personal">Следующий вариант</a>'}</div>
      <section>${x.ids.map((id,i)=>{
        const z=bank.find(item=>item.id===id),ok=x.answers[id]?.ok
        return `<a class="taskResult" href="#personal/${i}"><span>${i+1}. ${z.topic}</span><span class="${ok===true?'won':ok===false?'lost':''}">${ok===true?'✓ Верно':ok===false?'× Ошибка':x.answers[id]?'Без оценки':'Без ответа'} →</span></a>`
      }).join('')}</section>`
    if($('#closePersonal'))$('#closePersonal').onclick=()=>{
      if(missing<0||confirm('Завершить вариант? Непроверенные задания не повлияют на статистику.')){
        x.end=true;save();render()
      }
    }
    return
  }
  const i=Number.isInteger(+page)&&x.ids[+page]!=null?+page:x.pos
  history.replaceState(null,'','#personal/'+i)
  const z=bank.find(q=>q.id===x.ids[i])
  x.pos=i
  save()
  study(z.id,null,x)
  const form=$('form'),back=$('.study .between a'),link=$('#check').nextElementSibling
  back.href='#stats'
  back.textContent='← Статистика'
  const result=x.end||i===count-1
  link.href=result?'#personal/result':'#personal/'+(i+1)
  link.textContent=result?'К итогам →':'Дальше →'
  $('.study .between').insertAdjacentHTML('afterend',`<section class="adaptiveSteps"><div><strong>${x.diagnostic?'Диагностический':'Персональный'} вариант · ${i+1} из ${count}</strong><a href="#personal/result" class="link">${x.end?'Результат':'К итогам'} →</a></div>
    <div class="stepStrip">${x.ids.map((id,k)=>{
      const ok=x.answers[id]?.ok
      return `<a href="#personal/${k}" class="${ok===true?'won':ok===false?'lost':''}" ${i===k?'aria-current="step"':''}>${k+1}${ok==null?'':ok?' ✓':' ×'}</a>`
    }).join('')}</div></section>`)
  if(x.answers[z.id]||x.end)lockPersonal(x,z)
  else{
    const input=form.oninput
    form.oninput=()=>{
      input()
      x.draft[z.id]=z.type<2?[...form.querySelectorAll(':checked')].map(e=>e.value).join(''):form.elements[0].value
      save()
    }
  }
  if(x.end&&!x.answers[z.id])$('#feedback').innerHTML='<p>Задание пропущено. Оно не влияет на точность.</p>'
}
function lockPersonal(x,z){
  const i=x.ids.indexOf(z.id)
  for(const el of $('form').elements)el.disabled=true
  $('#check').hidden=true
  $('form').onsubmit=e=>e.preventDefault()
  const current=$('.stepStrip [aria-current]')
  if(current){
    const ok=x.answers[z.id]?.ok
    current.className=ok==null?'':ok?'won':'lost'
    current.textContent=(i+1)+(ok==null?'':ok?' ✓':' ×')
  }
  if(x.end)for(const btn of document.querySelectorAll('.selfMark button'))btn.disabled=true
  if(variantCount(x).done===x.ids.length&&!x.end){
    $('#check').nextElementSibling.href='#personal/result'
    $('#check').nextElementSibling.textContent='К итогам варианта →'
  }
}
function validatePersonal(){
  const x=db.personal
  if(x&&(!Array.isArray(x.ids)||!x.ids.length||x.ids.length>10||new Set(x.ids).size!==x.ids.length||
    !Number.isInteger(x.round)||!Number.isInteger(x.pos)||!x.ids[x.pos]||!x.answers||!x.draft||
    x.ids.some(id=>!bank.some(z=>z.id===id)||typeof (x.draft[id]??'')!=='string'||(x.answers[id]&&typeof x.answers[id].s!=='string'))))delete db.personal
  if(db.days&&typeof db.days!=='object')delete db.days
}

