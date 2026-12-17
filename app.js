const $=q=>document.querySelector(q)
const video=$('video'),still=$('#still'),play=$('.play'),strip=$('#strip'),dialog=$('dialog')
const shots=[['game','Трейлер'],['room','Унтлагын өрөө'],['insect','Шумуул'],['flight','Нислэг'],['piercing','Нойрсож буй LHMA'],['cheek','Ойроос']]
function pick(n){
 video.pause()
 video.hidden=play.hidden=$('.ribbon').hidden=n!==0
 video.controls=false
 still.hidden=$('#expand').hidden=n===0
 if(n){still.src=shots[n][0]+'.jpg';still.alt=shots[n][1]}
 ;[...strip.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)))
}
shots.forEach(([src,title],i)=>{
 const b=document.createElement('button'),img=new Image()
 b.title=title;img.src=src+'.jpg';img.alt=title;b.append(img)
 b.onclick=()=>pick(i);strip.append(b)
})
pick(0)
play.onclick=()=>{play.hidden=$('.ribbon').hidden=true;video.controls=true;video.play().catch(()=>{video.controls=true})}
video.onended=()=>{video.currentTime=0;pick(0)}
$('#expand').onclick=still.onclick=()=>{$('dialog img').src=still.src;dialog.showModal()}
dialog.onclick=()=>dialog.close()
$('#share').onclick=async()=>{
 try{await navigator.clipboard.writeText(location.origin+location.pathname);$('#notice').textContent='Линк хууллаа';setTimeout(()=>$('#notice').textContent='',2300)}
 catch{prompt('Линк хуулах',location.href.split('#')[0])}
}
for(const [key,action] of [['W A S D','Нисэх'],['Хулгана','Чиглүүлэх'],['Space / Ctrl','Өгсөх / доошлох'],['Shift / X','Хурдасгах / удаашрах'],['Зүүн товч','Дарж бариад хооллох'],['Баруун товч','Огцом бултах'],['F','Бай руу харах'],['Esc / R','Түр зогсоох / дахин эхлэх'],['M / F1','Дуу / дэлгэцийн мэдээлэл']]){
 const row=document.createElement('div'),k=document.createElement('kbd'); k.textContent=key;row.append(k,action);$('#controls').append(row)
}
$('#keys').addEventListener('toggle',()=>{if($('#keys').open)$('#keys').scrollIntoView({block:'nearest'})})
$('.navlinks a[href="#keys"]').onclick=()=>{$('#keys').open=true}
