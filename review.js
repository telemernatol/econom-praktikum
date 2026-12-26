const solutionParts={"19":[[[2,409,448]],[[2,500,573]],[[2,641,697]],[[2,749,788],[3,54,161]],[[3,295,385]],[[3,590,646]],[[3,752,792],[4,54,92]],[[4,179,344]],[[4,411,533]],[[4,637,694]],[[5,142,266]],[[5,422,533]],[[5,694,769],[6,54,110]],[[6,339,445]],[[6,668,792],[7,54,198]],[[7,451,524]],[[7,660,734]],[[8,187,311]],[[8,396,469]],[[8,637,715]],[[5,302,800],[6,36,800],[7,36,800]],[[8,386,800],[9,36,800],[10,36,800]],[[11,320,800],[12,36,800],[13,36,800]],[[14,421,800],[15,36,800],[16,36,800],[17,36,800]]],"20":[[[2,460,550]],[[2,601,641]],[[2,692,748]],[[3,117,189]],[[3,289,396]],[],[[3,693,749]],[[4,137,193]],[[4,333,440]],[[4,531,615]],[],[[5,346,519]],[[5,624,662]],[[6,98,322]],[[6,490,792],[7,55,157]],[[7,478,534]],[[7,687,777]],[[8,154,210]],[[8,363,593]],[[8,679,737]],[[5,371,800],[6,36,800]],[[7,387,800],[8,36,800],[9,36,800]],[[10,410,800],[11,36,800]],[[12,324,800],[13,36,800],[14,36,800],[15,36,800],[16,36,800]]],"21":[[[2,426,499]],[[2,567,624]],[[2,692,765]],[[3,119,192]],[[3,295,385]],[[3,560,650]],[[4,80,204]],[[4,378,502]],[[4,626,682]],[[5,60,235]],[[5,443,550]],[[6,55,179]],[[6,336,511]],[[6,668,792]],[[7,229,455]],[[7,654,681]],[[8,55,111]],[[8,196,380]],[[8,516,640]],[[9,243,384]],[[14,367,800],[15,36,800],[16,36,800],[17,36,800]],[[18,455,800],[19,36,800],[20,36,800],[21,36,800],[22,36,800]],[[23,320,800],[24,36,800],[25,36,800],[26,36,800]],[[27,213,800],[28,36,800]]],"22":[[[2,425,498]],[[2,564,619]],[[2,685,792]],[[3,118,303]],[[3,422,512]],[[3,728,784],[4,54,128]],[[4,230,382]],[[4,472,528]],[[4,685,792]],[[5,207,297]],[[5,600,707]],[[6,106,349]],[[6,538,644]],[[7,61,286]],[[7,409,482]],[[8,103,193]],[[8,312,419]],[[8,555,691]],[[9,66,159]],[[9,261,402]],[[14,450,800],[15,36,800],[16,36,800],[17,36,800]],[[18,371,800],[19,36,800],[20,36,800],[21,36,800],[22,36,800]],[[23,337,800],[24,36,800],[25,36,800]],[[26,332,800],[27,36,800],[28,36,800],[29,36,800]]],"23":[[[1,460,497]],[[1,578,798],[2,43,192]],[[2,305,447]],[[2,576,698]],[[3,53,137]],[[3,400,448]],[[3,607,662],[4,43,276]],[[4,425,546]],[[4,731,797],[5,46,164]],[[5,262,375]],[[5,674,731]],[[6,170,221]],[[6,381,453]],[[6,562,694]],[[7,138,395]],[[11,472,800],[12,36,800],[13,36,800]],[[14,419,800],[15,36,800],[16,36,800],[17,36,800],[18,36,800]],[[19,265,800],[20,36,800],[21,36,800],[22,36,800],[23,36,800],[24,36,800]]],"24":[[[2,497,553]],[[2,666,722]],[[3,180,237]],[[3,398,607]],[[3,719,792],[4,54,113]],[[4,364,454]],[[4,600,673]],[[5,92,233]],[[5,447,622]],[[6,92,320]],[[6,613,791]],[[7,362,571]],[[7,669,750]],[[8,103,215]],[[8,365,762]],[[12,404,800],[13,36,800],[14,36,800],[15,36,800]],[[16,438,800],[17,36,800],[18,36,800]],[[19,497,800],[20,36,800]]],"25":[[[1,463,520]],[[1,632,756]],[[2,112,202]],[[2,399,506]],[[2,752,792],[3,54,128]],[[3,446,620]],[[4,55,375]],[[4,534,792]],[[5,208,349]],[[5,526,683]],[[6,294,418]],[[6,504,593]],[[7,154,304]],[[7,421,443]],[[7,562,619]],[[9,354,800],[10,36,800]],[[11,371,800],[12,36,800],[13,36,800]],[[14,447,800],[15,36,800],[16,36,800]]]}
const docPromises=new Map(), readyCards=new Map(), preparing=new Map()
const cacheDB=new Promise(resolve=>{
try{let req=indexedDB.open('econom-content-2',1)
req.onupgradeneeded=()=>req.result.createObjectStore('data')
req.onerror=req.onblocked=()=>resolve(null)
req.onsuccess=()=>resolve(req.result)
}catch{resolve(null)}})
async function localData(k,value){
try{let db=await cacheDB;if(!db)return
let st=db.transaction('data',value===undefined?'readonly':'readwrite').objectStore('data')
if(value!==undefined){st.put(value,k);return}
return await new Promise(resolve=>{let r=st.get(k);r.onsuccess=()=>resolve(r.result);r.onerror=()=>resolve()})}catch{}}
let engine
async function getPaper(y,t,file,answer=false){
const key=(answer?'key/':'archive/')+y+'-'+(answer&&y>=21||!answer&&y==22?0:t)
if(file)docPromises.delete(key)
if(!docPromises.has(key))docPromises.set(key,(async()=>{
const lib=engine??=import('./pdf.min.mjs')
let data=file?await file.arrayBuffer():await localData(key)
if(!data){
let res=await fetch('./'+key+'.pdf',{cache:'force-cache'})
if(!res.ok)throw Error('Источник временно недоступен')
data=await res.arrayBuffer()
if(!new TextDecoder().decode(data.slice(0,8)).includes('%PDF'))throw Error('Нет документа')
localData(key,data.slice(0))}
const pdfjs=await lib
pdfjs.GlobalWorkerOptions.workerSrc='./pdf.worker.min.mjs'
let pdf=await pdfjs.getDocument({data,isEvalSupported:false,useSystemFonts:true}).promise
if(!answer&&pdf.numPages!==Math.max(...fragments[y].slice(y==22?0:t*20,y==22?24:t*20+20).flat().map(x=>x[0])))throw Error('Структура файла изменилась')
// PDF.js 5 shares its page mapper. Capture this document's pages before another document opens.
const pages=Array.from({length:pdf.numPages},(_,i)=>pdf.getPage(i+1))
await Promise.all(pages)
return {numPages:pdf.numPages,getPage:n=>pages[n-1]}})().catch(err=>{docPromises.delete(key);throw err}))
return docPromises.get(key)}
function buildText(parts){
let lines=[],last=null
for(let item of parts){
let word=item.str,prev=last?.str||''
if(!word.trim())continue
if(last&&last.transform[5]-item.transform[5]>8&&/^([1-4а-я]\)|[•▪])/.test(word.trim()))lines.push('\n')
if(last&&!prev.endsWith(' ')&&!word.startsWith(' ')&&!/^[,.;:!?)]/.test(word)){
let dx=item.transform[4]-last.transform[4]-last.width
if(dx<0&&prev.endsWith('-')&&/^[а-яё]/.test(word)&&lines.at(-1)===prev)lines[lines.length-1]=prev.slice(0,-1)
else if(dx>1.3||dx< -3)lines.push(' ')}
lines.push(word);last=item}
return lines.join('')}
async function piece(pdf,chunk,scale,needText=true){
const [num,from,to]=chunk,page=await pdf.getPage(num),v=page.getViewport({scale})
let text=''
if(needText){
const data=await page.getTextContent()
text=buildText(data.items.filter(s=>s.str&&v.height/scale-s.transform[5]>=from&&v.height/scale-s.transform[5]<to))}
let canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
canvas.width=Math.ceil(v.width-52*scale);canvas.height=Math.ceil((to-from)*scale)
await page.render({canvasContext:ctx,viewport:v,transform:[1,0,0,1,-26*scale,-from*scale]}).promise
let blob=await new Promise(r=>canvas.toBlob(r,'image/webp',.94))
canvas.width=canvas.height=1
return {blob,text}}
function prepare(z,file){
if(readyCards.has(z.id))return Promise.resolve(readyCards.get(z.id))
if(preparing.has(z.id))return preparing.get(z.id)
let job=(async()=>{
let card=file?null:await localData('card'+z.id)
if(!card){
let pdf=await getPaper(z.y,z.t,file),parts=[]
for(let chunk of z.chunks)parts.push(await piece(pdf,chunk,2.4))
let text=parts.map(p=>p.text).join(' ')
let complex=z.type===3||parts.length>1||/[𝑥𝑄∑∫√∞\u0000-\u0008\uE000-\uF8FF]/u.test(text)||[[21,19],[24,11],[25,8],[19,10],[19,14],[22,19]].some(([y,n])=>z.y==y&&z.n===n)
card={parts,complex}
if(!file)localData('card'+z.id,card)}
readyCards.set(z.id,card)
return card})().finally(()=>preparing.delete(z.id))
preparing.set(z.id,job)
return job}
function attachPicture(container,part){
let img=new Image(),url=URL.createObjectURL(part.blob)
img.onload=img.onerror=()=>URL.revokeObjectURL(url)
img.alt=part.text||'Расчёты и пояснения жюри';img.src=url
let wrap=document.createElement('div')
wrap.className='facsimile';wrap.append(img);container.append(wrap)
}
function paintCard(node,card){
let panel=document.createElement('div')
panel.className='original'+(card.complex?'':' asText')
for(let part of card.parts){
attachPicture(panel,part)
let body=document.createElement('div');body.className='liveText';body.textContent=part.text;panel.append(body)}
let btn=document.createElement('button');btn.className='link viewSwitch'
function label(){btn.textContent=panel.classList.contains('asText')?'Показать исходную вёрстку':'Показать текст'}
label();btn.onclick=()=>{panel.classList.toggle('asText');label()}
node.replaceChildren(panel,btn)}
function warmSolution(z){
if(solutionParts[z.y][z.n].length)getPaper(z.y,z.t,null,true).catch(()=>{})}
function showOriginal(node,z,file){
let card=readyCards.get(z.id)
if(card)paintCard(node,card)
else{
node.setAttribute('aria-busy','true')
node.innerHTML='<div class="placeholder" aria-label="Подготовка условия"></div>'
prepare(z,file).then(c=>{node.removeAttribute('aria-busy');paintCard(node,c)}).catch(()=>{
node.innerHTML='<p>Источник сейчас недоступен. Повторите загрузку или выберите оригинальный файл тура.</p><div class="tools"><button>Повторить</button><a target="_blank" rel="noopener" href="'+z.archive[0]+'">Источник ↗</a></div><input type="file" aria-label="Выбрать файл тура" accept="application/pdf">'
node.querySelector('button').onclick=()=>showOriginal(node,z)
node.querySelector('input').onchange=e=>{if(e.target.files[0])showOriginal(node,z,e.target.files[0])}
})}
warmSolution(z)
let next=real[real.indexOf(z)+1];if(next)prepare(next).catch(()=>{})
}
async function warmCards(){
const seen=new Set()
await Promise.all(real.map(async z=>{
let card=await localData('card'+z.id)
if(card)readyCards.set(z.id,card)}))
for(let z of real)if(!readyCards.has(z.id)&&!seen.has(z.archive[0])){seen.add(z.archive[0]);getPaper(z.y,z.t).catch(()=>{})}
for(let z of real){
if(readyCards.has(z.id))continue
await new Promise(resolve=>setTimeout(resolve,14))
try{await prepare(z)}catch{}}
}
function addReview(target,z){
let review=document.createElement('section')
review.className='worked'
review.innerHTML='<small>ВсОШ · '+z.year+' · № '+z.no+'</small><h3>Разбор решения</h3>'+lessonHTML(z)
target.append(review)
let parts=solutionParts[z.y][z.n]
if(!parts.length)return
let body=document.createElement('div');body.className='jury'
let top=document.createElement('div');top.className='solutionHeader'
top.innerHTML='<b>'+(z.type===3?'Решение и критерии жюри':'Объяснение жюри')+'</b><button type="button" class="link">Увеличить +</button>'
top.querySelector('button').onclick=e=>{let zoom=body.classList.toggle('zoom');e.target.textContent=zoom?'Уменьшить −':'Увеличить +'}
const details=document.createElement('details')
details.className='official'
details.innerHTML='<summary>Материалы жюри</summary>'
details.append(top,body);review.append(details)
async function load(){
body.replaceChildren()
let slots=parts.map(()=>{let s=document.createElement('div');s.className='placeholder';body.append(s);return s})
try{
let pdf=await getPaper(z.y,z.t,null,true)
for(let i=0;i<parts.length;i++){
if(!review.isConnected)return
let key='answer'+z.id+'-'+i,part=await localData(key)
if(!part){part=await piece(pdf,parts[i],2.65,z.y!='23');localData(key,part)}
let slot=slots[i];slot.className=''
attachPicture(slot,part)
if(z.y!='23'&&z.type!==3&&part.text.length>12){
let text=document.createElement('div');text.textContent=part.text;slot.append(text);text.className='solutionText'
}}}catch{body.innerHTML='<p>Не удалось получить разбор жюри.</p><button class="link">Повторить загрузку</button>';body.querySelector('button').onclick=load}}
details.ontoggle=()=>{if(details.open&&!body.childElementCount)load()}}
