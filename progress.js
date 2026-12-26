/* Store a single outcome per bank ID, independent of attempts and exam scores. */
function outcome(z){return db.progress?.[z.id]}
function mistakes(topic){return bank.filter(z=>outcome(z)?.ok===false && (!topic||z.topic===topic))}
function updateBadge(){
  const n=mistakes().length
  $('#pending').textContent=n||''
  $('#pending').hidden=!n
}
function remember(z,ok){
  if(typeof ok!=='boolean')return
  const old=outcome(z)
  db.progress[z.id]={ok,missed:!ok||!!old?.missed}
}
function record(z,ok){
  remember(z,ok)
  logDay(z,ok)
  save()
  updateBadge()
}
function restoreProgress(){
  validatePersonal()
  const legacy=!db.progress||typeof db.progress!=='object'||Array.isArray(db.progress)
  if(legacy)db.progress={}
  for(const z of bank){
    const p=outcome(z)
    if(p&&(typeof p.ok!=='boolean'||typeof p.missed!=='boolean'))delete db.progress[z.id]
    if(!legacy)continue
    const study=db.study?.[z.id]
    if(study?.s?.trim()){
      if(z.type===2)study.ok=z.native?rightValue(z.meta,study.s):matchShort(z,study.s)
      remember(z,study.ok)
    }
    const run=z.variant&&db.runs[z.variant-1]
    if(run&&z.k in run.scores&&run.draft[z.k]?.trim()){
      const ok=z.type===3?run.scores[z.k]===20:z.type===2?matchShort(z,run.draft[z.k]):run.scores[z.k]>0
      if(!ok||!outcome(z))remember(z,ok)
    }
  }
  collectPapers(legacy)
  if(legacy)save()
}
function collectPapers(legacy=false){
  for(const [key,p] of Object.entries(db.papers||{})){
    if((!legacy&&p.reviewed)||(!p.end&&Date.now()<p.until))continue
    p.end=true
    for(const z of real){
      if(z.y+'-'+z.t!==key)continue
      const value=p.values[z.i]?.trim()
      if(!value)continue
      if(z.type===3&&p.grades[z.i]==null)continue
      const ok=z.type===3?p.grades[z.i]===z.meta.points:rightValue(z.meta,value)
      // No dates in older backups. Keep an unresolved error from either source.
      if(!legacy||!outcome(z)||!ok)remember(z,ok)
      if(!legacy)logDay(z,ok,new Date(Math.min(Date.now(),p.until)))
    }
    p.reviewed=true
    save()
  }
  updateBadge()
}
function topicKey(a){return /^(0|[1-9]\d*)$/.test(a)&&topics[a]?String(a):'all'}
function reviewRoute(k){return k==='all'?'#errors':'#errors/'+k}
function retryRoute(z,k){return '#retry/'+z.id+'/'+k}
function reviewList(a){
  const k=topicKey(a),topic=topics[k],rows=mistakes(topic),all=mistakes()
  const counts=topics.map(t=>mistakes(t).length)
  main.innerHTML=`<section class="progressHead">
    <div><small>Повторение · ${rows.length} из ${all.length}</small><h2>Работа над ошибками</h2></div>
    <a class="link" href="#stats">Статистика по темам →</a></section>
    <p class="progressHelp">Здесь собраны ошибки из банка и вариантов. Решите задание верно, и оно исчезнет из списка. Баллы за сданные варианты сохранятся.</p>
    ${all.length||topic?`<div class="reviewTools">
      <label>Тема<select id="errorTopic"><option value="all">Все темы (${all.length})</option>
      ${topics.map((t,i)=>counts[i]||k==i?`<option value="${i}" ${k==i?'selected':''}>${t} (${counts[i]})</option>`:'').join('')}</select></label>
      ${rows.length?`<a class="cta" href="${retryRoute(rows[0],k)}">Решить заново</a>`:''}</div>`:''}
    <section class="reviewQueue">${rows.length?rows.map(z=>`<a class="hit" href="${retryRoute(z,k)}">
      <small>${origin(z)} · ${z.topic} · ${z.level}</small><div>${esc(z.q)}</div><span aria-hidden="true">→</span></a>`).join(''):
    `<div class="clearQueue"><h3>${all.length?'В этой теме ошибок не осталось':bank.some(z=>outcome(z)?.missed)?'Все ошибки исправлены':'Пока нет ошибок'}</h3>
    <a href="${all.length?'#errors':'#bank'}" class="link">${all.length?'К остальным ошибкам':'Перейти в банк заданий'} →</a></div>`}</section>`
  if($('#errorTopic'))$('#errorTopic').onchange=e=>go(reviewRoute(topicKey(e.target.value)).slice(1))
  for(const z of rows.slice(0,4))if(z.native)prepare(z).catch(()=>{})
}
function setupRetry(z,k){
  if(k==null)return
  const back=$('.study .between a')
  back.href=reviewRoute(k)
  back.textContent='← Работа над ошибками'
  const queue=mistakes(topics[k]),index=queue.indexOf(z)
  const next=queue.length>1?queue[(index+1)%queue.length]:null
  const link=$('#check').nextElementSibling
  link.href=next?retryRoute(next,k):reviewRoute(k)
  link.textContent=next?'Дальше →':'К списку'
}
function practiceResult(z,k,wasWrong,session){
  if(session)lockPersonal(session,z)
  const feedback=$('#feedback')
  const box=document.createElement('div')
  box.className='reviewResult'
  feedback.querySelector('.notice').after(box)
  function show(){
    const answer=session?session.answers[z.id]:db.study[z.id]
    const ok=answer.ok
    const message=ok!==outcome(z)?.ok?'':ok===false?'В работе над ошибками':ok&&(wasWrong||outcome(z)?.missed)?'Ошибка исправлена':''
    const queue=k==null?[]:mistakes(topics[k]).filter(item=>item!==z)
    const href=k==null?'#errors':queue.length?retryRoute(queue[0],k):reviewRoute(k)
    const label=k==null?'К ошибкам':queue.length?'Следующее задание':'К списку'
    box.innerHTML=(z.type===3?`<div class="selfMark"><b>Оцените своё решение</b>
      <button type="button" aria-pressed="${ok===true}" data-ok="yes">Всё верно</button>
      <button type="button" aria-pressed="${ok===false}" data-ok="no">Есть ошибки</button></div>`:'')+
      (message?`<div class="followUp"><span>${message}</span><a class="link" href="${href}">${label} →</a></div>`:'')
    for(const btn of box.querySelectorAll('button'))btn.onclick=()=>{
      if(session?.end)return
      answer.ok=btn.dataset.ok==='yes'
      record(z,answer.ok)
      show()
      if(session)lockPersonal(session,z)
    }
  }
  show()
}
function topicSummary(list){
  const tried=list.filter(z=>outcome(z)),right=tried.filter(z=>outcome(z).ok)
  const count=tried.length,good=right.length,bad=count-good
  return {count,good,bad,fixed:right.filter(z=>outcome(z).missed).length,rate:count?Math.round(good/count*100):null}
}
function progressOverview(){
  const total=topicSummary(bank)
  const rows=topics.map((topic,i)=>{
    const entries=bank.filter(z=>z.topic===topic)
    return {topic,i,size:entries.length,...topicSummary(entries)}
  }).filter(r=>r.size).sort((a,b)=>b.bad-a.bad||(a.rate??101)-(b.rate??101)||b.count-a.count)
  return `<section class="progressHead"><div><small>Личный прогресс</small><h2>Статистика</h2></div><a class="link" href="#errors">Работа над ошибками (${total.bad}) →</a></section>
    <div class="totals">
      <div><strong>${total.count}<small> / ${bank.length}</small></strong>Проверено</div>
      <div><strong>${total.count?total.rate+'%':'—'}</strong>Верно${total.count?' · '+total.good:''}</div>
      <a href="#errors"><strong>${total.bad}</strong>С ошибками ↗</a>
      <div><strong>${total.fixed}</strong>Исправлено</div>
    </div>${variantPanel()}<section id="calendar" aria-label="Прогресс по дням"></section>
    <section class="topicReport"><h3>Результаты по темам</h3>
    <p class="progressHelp">${total.count?'Сначала темы с наибольшим числом ошибок.':'Решите первое задание, чтобы увидеть свои результаты.'} Каждое задание учитывается один раз по последней проверке. Пропуски и решения без оценки не влияют на точность.</p>
    <div class="topicLine columns"><span>Тема</span><span>Верно из проверенных</span><span>Точность</span><span>Ошибки</span><span></span></div>
    ${rows.map(r=>`<a class="topicLine" href="${r.bad?'#errors/'+r.i:'#bank/'+r.i}">
      <b>${r.topic}</b>
      <div class="topicNumbers">${r.count?`${r.good} из ${r.count}`:'Нет оценок'}</div>
      <div class="metric"><span class="meter" aria-hidden="true"><i style="width:${r.rate??0}%"></i></span>${r.count?r.rate+'%':'—'}</div>
      <span class="errorNum ${r.bad?'marked':''}"><span>Ошибки · </span>${r.count?r.bad:'—'}</span>
      <span class="link">${r.bad?'Исправить':'К заданиям'} →</span></a>`).join('')}</section>
      <p class="progressHelp">Развёрнутые решения учитываются по самооценке. Если выставлено меньше максимального балла, задание попадает на повторение. Данные хранятся в этом браузере.</p>
      <h3 class="variantTitle">Тренировочные варианты</h3>`
}

