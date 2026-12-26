'use strict'
const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog'),key='matan-lab-295-v1'
let db={},bank,mode=0,review=false,lock=false
try{db=JSON.parse(localStorage.getItem(key))||{}}catch{}
db.kk=true;db.dark=true
db.runs??={}
const t=(ru,kk)=>db.kk?kk:ru,save=()=>{try{localStorage.setItem(key,JSON.stringify(db))}catch{}}
const paths={brand:'M3 16C6 2 13 2 13 12S20 22 22 7M2 12C5 22 10 22 11 12S18 2 21 10',arrow:'M4 12h16m-6-6 6 6-6 6',prev:'M20 12H4m6-6-6 6 6 6',chev:'m9 6 6 6-6 6',cross:'m6 6 12 12m0-12L6 18',check:'m4 12 5 5L20 6',sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',moon:'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11',hint:'M9 18h6c0-4 4-4 4-9a7 7 0 1 0-14 0c0 5 4 5 4 9m1 3h4',mix:'M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3',again:'M3 11a9 9 0 1 1 2 7M3 5v6h6',grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',motion:'M3 6h7M3 12h5M3 18h7M13 5l9 7-9 7z'}
const ic=n=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[n]+'"/></svg>'
const button=(label,fn,c='ghost',attrs='')=>`<button class="${c}" onclick="${fn}" ${attrs}>${label}</button>`
const nameOf=m=>t('Вариант '+m,m+'-нұсқа'),count=r=>Object.keys(r?.picks||{}).length,wrong=r=>r.ids.filter(id=>r.picks[id]>0),run=()=>review?db.runs[mode].retry:db.runs[mode]
const label=m=>db.runs[m]?.done?t('Результат','Нәтиже'):db.runs[m]?t('Продолжить','Жалғастыру'):t('Начать','Бастау')
const progress=(a,b)=>`<div class=progress><i style="width:${100*a/b}%"></i></div>`
function header(){
 document.body.className=(db.dark?'dark ':'')+(db.still?'still':'')
 document.documentElement.lang=db.kk?'kk':'ru'
 document.title='MathLab · '+t('Математический анализ','Математикалық анализ')
 $('header').innerHTML=button('<i>'+ic('brand')+'</i>MathLab','home()','brand')+'<div class=langs>'+button('РУС','language(false)',!db.kk?'active':'')+button('ҚАЗ','language(true)',db.kk?'active':'')+'</div>'+button(ic(db.dark?'sun':'moon'),'db.dark=!db.dark;header()','square','aria-label="'+t('Сменить тему','Тақырыпты өзгерту')+'"')
 save()
}
function language(kk){if(db.kk===kk)return;db.kk=kk;header();mode?show():home()}
function home(){
 if(mode)window.scrollTo(0,0);mode=0;review=false
 const numbers=Array.from({length:12},(_,i)=>i+1),total=numbers.reduce((a,i)=>a+count(db.runs[i]),0)
 let next=db.last&&db.runs[db.last]&&!db.runs[db.last].done?db.last:numbers.find(i=>!db.runs[i]?.done)||1
 const mix=db.runs[13]
 main.innerHTML=`<section class="hero"><div class=art aria-hidden=true><canvas width=900 height=620></canvas><i>f ′(x)</i><i>π</i><i>∫</i></div>
 <div class=stats>${t('295 вопросов','295 сұрақ')}<i></i>${t('12 вариантов','12 нұсқа')}<i></i>${t('Пройдено','Өтілді')} ${total}/295</div>
 <h1>${t('Математический<br>анализ','Математикалық<br>анализ')}</h1>
 ${button(label(next)+' · '+nameOf(next)+ic('arrow'),'start('+next+')','start')}</section>
 <div class="mix panel">${button('<span class=symbol>'+ic('mix')+'</span><span><strong>'+nameOf(13)+' · '+t('Вперемешку','Аралас')+'</strong><small>'+t('25 случайных вопросов','25 кездейсоқ сұрақ')+(mix?' · '+count(mix)+'/25':'')+'</small></span>','start(13)','')}
 ${button(ic('again')+t('Новые 25','Жаңа 25'),'renew(13)','purple')}${button(label(13)+ic('arrow'),'start(13)')}</div>
 <div class=row><h2>${t('Варианты','Нұсқалар')}</h2><small>${t('Завершено','Аяқталды')} ${numbers.filter(i=>db.runs[i]?.done).length} / 12</small></div>
 <div class=list>${numbers.map(i=>{
 const from=25*(i-1),n=i===12?20:25,r=db.runs[i],v=count(r),hue=['var(--blue)','var(--violet)','var(--green)','var(--gold)'][(i-1)%4]
 return button(`<span class=info><span class=symbol style="color:${hue}">${['∞','ƒ′','∫','∂','lim','dx','∫','∇','Σ','∫∫','Δ','∭'][i-1]}</span><span><strong>${nameOf(i)}</strong><small>${t('Вопросы ','Сұрақтар ')}${from+1}–${from+n}</small></span>${ic(r?.done?'check':'chev')}</span><span class=row>${progress(v,n)}<em>${v} / ${n}</em></span>`,'start('+i+')','panel tile '+(r?.done?'done':''))
 }).join('')}</div>
 <div class="row foot">${button(ic('motion')+t('Анимация','Анимация')+' · '+(db.still?t('Выкл','Өшірулі'):t('Вкл','Қосулы')),'db.still=!db.still;header();home()','subtle')}${button(ic('again')+t('Сбросить прогресс','Нәтижені өшіру'),'resetAll()','subtle')}</div>`
 draw()
}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function randomSet(){
 const used=new Set(),ids=[]
 for(const id of shuffle(bank.map((_,i)=>i))){
 const text=bank[id][0][0]
 if(used.has(text))continue
 used.add(text);ids.push(id)
 if(ids.length===25)break
 }
 return ids
}
function make(ids){return {ids,pos:0,picks:{},orders:ids.map(id=>shuffle(bank[id][0].slice(1).map((_,i)=>i))),hints:{}}}
function start(m,fresh=false){
 mode=m;db.last=m
 if(fresh||!db.runs[m]){
 let ids=m===13?randomSet():Array.from({length:m===12?20:25},(_,i)=>(m-1)*25+i)
 db.runs[m]=make(ids)
 }
 summary.close();review=false
 save();window.scrollTo(0,0);show()
}
function confirmAction(message,yes,action){
 dlg.innerHTML='<h3>'+message+'</h3><div class=actions>'+button(t('Отмена','Бас тарту'),'dlg.close()')+button(yes,'','primary')+'</div>'
 dlg.querySelector('.primary').onclick=()=>{dlg.close();action()};dlg.showModal()
}
function resetAll(){confirmAction(t('Сбросить прогресс всех вариантов?','Барлық нұсқаның нәтижесін өшіру керек пе?'),t('Сбросить','Өшіру'),()=>{db.runs={};delete db.last;save();home()})}
function renew(m){
 const go=()=>start(m,true)
 if(db.runs[m]&&count(db.runs[m]))confirmAction(m===13?t('Заменить текущую попытку 25 новыми вопросами?','Осы талпынысты 25 жаңа сұрақпен ауыстыру керек пе?'):t('Пройти вариант заново? Результат этой попытки будет сброшен.','Қайта бастау керек пе? Осы нұсқаның нәтижесі өшіріледі.'),t('Начать','Бастау'),go)
 else go()
}
const summary=document.createElement('dialog')
summary.className='summary'
summary.setAttribute('aria-labelledby','scoreTitle')
document.body.append(summary)
function leaveScore(){summary.close();home()}
summary.oncancel=e=>{e.preventDefault();leaveScore()}
function retry(){
 const original=db.runs[mode],ids=wrong(run())
 if(!ids.length)return
 if(review||!original.retry||original.retry.done)original.retry=make(ids)
 summary.close();review=true;save();window.scrollTo(0,0);show()
}
function result(){
 const r=run(),n=r.ids.length,e=wrong(r).length,percent=Math.round(100*(n-e)/n)
 const resume=!review&&r.retry&&!r.retry.done
 summary.innerHTML=`<div class=row><span class=pill>${nameOf(mode)}</span>${button(ic('cross'),'leaveScore()','subtle','aria-label="'+t('Закрыть','Жабу')+'"')}</div>
 <h2 id=scoreTitle>${review?t('Итоги повторения','Қайталау нәтижесі'):t('Результат варианта','Нұсқа нәтижесі')}</h2>
 <div class=scoreRing><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="53"/><circle cx="60" cy="60" r="53" pathLength="100" stroke-dasharray="${100*(n-e)/n} 100"/></svg><b>${percent}%</b></div>
 <div class=counts><div>${ic('check')}<b>${n-e}</b><span>${t('Правильных','Дұрыс')}</span></div><div>${ic('cross')}<b>${e}</b><span>${t('Неправильных','Қате')}</span></div></div>
 <div class=hintCount>${t('Использовано подсказок','Көмек саны')} · ${Object.keys(r.hints).length}</div>
 ${button(t('Работа над ошибками','Қатемен жұмыс')+(resume?' · '+count(r.retry)+'/'+r.retry.ids.length:'')+(e?ic('arrow'):''),'retry()','primary',e?'':'disabled')}
 ${review?button(t('К результату варианта','Нұсқа нәтижесіне'),'review=false;result()','ghost'):''}
 ${!review&&mode<12?button(nameOf(mode+1)+ic('arrow'),'summary.close();start('+(mode+1)+')','ghost'):''}
 ${button(ic('again')+(mode===13?t('Новые 25','Жаңа 25'):t('Пройти заново','Қайта бастау')),'renew('+mode+')','subtle')}
 ${button(t('Все варианты','Барлық нұсқалар'),'leaveScore()','subtle')}`
 if(!summary.open)summary.showModal()
 summary.scrollTop=0
}
function render(el,text){
 text.split('$').forEach((v,i)=>{
 if(!(i%2)){el.append(v);return}
 const box=document.createElement('span');box.className='formula'
 katex.render(v,box,{strict:'ignore',throwOnError:false})
 el.append(box)
 })
}
function fit(){
 document.querySelectorAll('.sheet>.enter .formula').forEach(el=>{
 const k=el.firstElementChild
 if(!k)return
 k.style.fontSize=''
 const w=el.parentElement.clientWidth-4
 if(w>0&&k.offsetWidth>w)k.style.fontSize=Math.max(14,parseFloat(getComputedStyle(k).fontSize)*w/k.offsetWidth)+'px'
 })
}
window.addEventListener('resize',fit)
const notes={
 63:['Степень числителя должна быть меньше степени знаменателя. Ключ исправлен.','Алымның дәрежесі бөлімнің дәрежесінен кіші болуы керек. Жауап түзетілді.'],
 104:['В условии предел уточнён по первому варианту исходника.','Шек бастапқы бірінші жауапқа сәйкес нақтыланды.'],
 135:['Добавлен верный ответ для y = 2t³ − 5.','y = 2t³ − 5 үшін дұрыс жауап қосылды.'],
 136:['В исходнике отсутствовал верный ответ. Он добавлен.','Түпнұсқада дұрыс жауап болмағандықтан, ол қосылды.'],
 185:['В файле отсутствует часть условия. Подсказка и проверка используют ключ файла.','Шарттың бір бөлігі жоқ. Тексеру мен көмек файлдағы жауапқа негізделген.'],
 239:['В файле все варианты совпадали. Добавлены четыре отвлекающих ответа.','Файлдағы жауаптардың бәрі бірдей болған. Төрт балама жауап қосылды.']
}
function show(dir=1){
 const finished=run().done
 const r=run(),id=r.ids[r.pos],n=r.ids.length,[q,...opts]=bank[id][+!!db.kk]
 main.innerHTML=`<section class=quiz><div class=row>${button(ic('prev')+(review?t('К результату','Нәтижеге'):nameOf(mode)),review?'review=false;show()':'home()','subtle')}${button(ic('grid')+t('Вопросы','Сұрақтар')+' · '+(r.pos+1)+' / '+n,'openMap()')}</div>
 ${progress(count(r),n)}
 <article class="sheet panel"><div class="row"><span class=pill>${review?t('Повторение','Қайталау'):t('Вопрос','Сұрақ')} № ${id+1}</span><span class=feedback role=status></span></div>
 <div class="enter ${dir<0?'backwards':''}"><div class=question></div><div class=options></div></div>
 <div class=actions>${button(ic('prev')+'<span>'+t('Назад','Артқа')+'</span>','jump(run().pos-1)','ghost','aria-label="'+t('Назад','Артқа')+'" '+(r.pos?'':'disabled'))}${button(ic('hint')+t('Подсказка','Көмек'),'hint()','hint')}${button('','next()','primary')}</div></article>
 ${notes[id+1]?'<p class=note>'+t(...notes[id+1])+'</p>':''}
 <div class=tools>${button(ic('again')+(mode===13?t('Новые 25','Жаңа 25'):t('Начать заново','Қайта бастау')),'renew('+mode+')','subtle')}${button(t('Все варианты','Барлық нұсқалар'),'home()','subtle')}</div></section>`
 render($('.question'),q)
 r.orders[r.pos].forEach((i,j)=>{
 const b=document.createElement('button');b.className='option'
 b.innerHTML='<span class=letter>'+'ABCDEF'[j]+'</span><span class=content></span>'
 render(b.lastElementChild,opts[i]);b.onclick=()=>{if(id in r.picks)return;r.picks[id]=i;save();paint();if(count(r)===r.ids.length){r.done=true;save();setTimeout(()=>{if(mode&&run()===r&&!dlg.open&&!summary.open)result()},db.still?0:480)}}
 $('.options').append(b)
 })
 paint();document.fonts.ready.then(fit);if(finished)result()
}
function paint(){
 const r=run(),id=r.ids[r.pos],picked=r.picks[id],n=r.ids.length,answered=id in r.picks
 document.querySelectorAll('.options:not(.outgoing .options) .option').forEach((b,j)=>{
 const i=r.orders[r.pos][j],ok=i===0&&(answered||r.hints[id]),bad=i!==0&&picked===i
 b.disabled=answered
 b.classList.toggle('yes',!!ok);b.classList.toggle('no',bad)
 if((ok||bad)&&!b.querySelector('svg'))b.insertAdjacentHTML('beforeend',ic(ok?'check':'cross'))
 })
 const f=$('.feedback')
 f.textContent=answered?(picked?t('Ошибка','Қате'):t('Верно!','Дұрыс!')):r.hints[id]?t('Ответ показан','Жауап көрсетілді'):''
 f.style.color=picked?'var(--red)':'var(--green)'
 $('.progress i').style.width=100*count(r)/n+'%'
 $('.actions .primary').innerHTML=(count(r)===n?t('Итоги','Нәтиже'):r.pos<n-1?t('Далее','Келесі'):t('Пропуски','Қалғаны'))+ic('arrow')
 fit()
}
function hint(){
 const r=run(),id=r.ids[r.pos]
 if(!(id in r.picks)){r.hints[id]=true;save();paint()}
 const b=$('.sheet>.enter .option.yes'),rect=b.getBoundingClientRect()
 if(rect.top<0||rect.bottom>Math.min(innerHeight,$('.actions').getBoundingClientRect().top))b.scrollIntoView({block:'center',behavior:db.still?'instant':'smooth'})
}
function jump(p){
 const r=run(),dir=p-r.pos
 if(p<0||p>=r.ids.length)return
 const old=$('.sheet>.enter'),height=old?.offsetHeight, width=old?.offsetWidth
 dlg.close();r.pos=p;save();show(dir)
 if(old&&!db.still&&dir){
 const box=$('.sheet>.enter'),end=box.offsetHeight
 const fade=old.cloneNode(true)
 fade.className='outgoing';fade.inert=true;fade.setAttribute('aria-hidden','true')
 Object.assign(fade.style,{top:box.offsetTop+'px',left:box.offsetLeft+'px',width:width+'px',height:height+'px'})
 $('.sheet').append(fade)
 fade.animate([{opacity:.75},{transform:'translateX('+(-Math.sign(dir)*18)+'px)',opacity:0}],{duration:145,easing:'ease-out',fill:'both'}).onfinish=()=>fade.remove()
 box.style.animationDelay='90ms'
 box.animate([{height:height+'px',overflow:'hidden'},{height:end+'px',overflow:'hidden'}],{duration:375,easing:'cubic-bezier(.22,.72,.28,1)'})
 }
 if(scrollY>$('.quiz').offsetTop)window.scrollTo({top:$('.quiz').offsetTop,behavior:db.still?'instant':'smooth'})
}
function next(){
 if(lock)return
 const r=run()
 if(count(r)===r.ids.length){r.done=true;save();result();return}
 if(r.pos<r.ids.length-1)jump(r.pos+1)
 else{openMap();dlg.querySelector('h3').textContent=t('Без ответа','Жауапсыз')+' · '+(r.ids.length-count(r));return}
 lock=true;setTimeout(()=>lock=false,220)
}
function openMap(){
 const r=run()
 dlg.innerHTML='<div class=row><h3>'+t('Вопросы','Сұрақтар')+'</h3>'+button(ic('cross'),'dlg.close()','square','aria-label="'+t('Закрыть','Жабу')+'"')+'</div><div class=map>'+r.ids.map((id,i)=>button(i+1,'jump('+i+')',(id in r.picks?r.picks[id]?'no':'yes':'')+(r.pos===i?' here':''))).join('')+'</div><small>'+t('Без ответа','Жауапсыз')+' · '+(r.ids.length-count(r))+'</small>'
 dlg.showModal()
}
let art
function draw(){
 const canvas=$('canvas'),c=canvas.getContext('2d')
 if(art){c.drawImage(art,0,0);return}
 const {sin,cos,PI}=Math,unit=v=>v.map(x=>x/Math.hypot(...v)),cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d]
 function curve(t){
 const x=(2+.84*cos(3*t))*cos(2*t),y=(2+.84*cos(3*t))*sin(2*t),z=1.12*sin(3*t)
 return [x*.94+y*.34,-.34*x+.94*y*.8+z*.6,z*.8-y*.6]
 }
 let rings=[],faces=[],N=330,L=54
 for(let i=0;i<=N;i++){
 let t=2*PI*i/N,p=curve(t),v=unit(curve(t+.0001).map((x,j)=>x-p[j])),a=unit(cross(v,[0,0,1])),b=cross(v,a),ring=[]
 for(let j=0;j<=L;j++){
 let u=j*2*PI/L,n=a.map((x,k)=>x*cos(u)+b[k]*sin(u)),[x,y,z]=p.map((x,k)=>x+.514*n[k])
 ring.push([434+x*108,323+y*104,z,...n])
 }
 rings.push(ring)
 }
 for(let i=0;i<N;i++)for(let j=0;j<L;j++){
 let ps=[rings[i][j],rings[i+1][j],rings[i+1][j+1],rings[i][j+1]],z=ps.reduce((s,p)=>s+p[2],0)/4
 faces.push({ps,z,i,j})
 }
 faces.sort((a,b)=>a.z-b.z)
 for(let {ps,z,i,j} of faces){
 let [x,y,_,nx,ny,nz]=ps[0],h=(1+sin(i/N*PI*6+nx*1.2))/2,d=Math.max(0,-nx*.45-ny*.53+nz*.67),spec=Math.pow(Math.max(0,-nx*.28-ny*.32+nz*.9),12),rim=Math.pow(1-Math.abs(nz),3)
 let color=[87+100*h,185-83*h,255].map((v,k)=>Math.round(v*(.49+.51*d)+[18,12,26][k]*z+spec*114+rim*93+15))
 c.beginPath();c.moveTo(x,y);for(let p of ps.slice(1))c.lineTo(p[0],p[1]);c.closePath()
 c.fillStyle=c.strokeStyle='rgb('+color.join(',')+')';c.lineWidth=1.5;c.stroke();c.fill()
 if(i%5===0||j%3===0){c.beginPath();c.moveTo(x,y);let p=ps[i%5===0?3:1];c.lineTo(p[0],p[1]);c.strokeStyle='rgba(250,255,255,.56)';c.lineWidth=1;c.stroke()}
 }
 art=canvas
}
header()
bank=mathQuestions;home()
