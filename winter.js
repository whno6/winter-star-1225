'use strict';
(()=>{
const $=s=>document.getElementById(s), cv=$('world'), c=cv.getContext('2d',{alpha:true})
const {sin,cos,PI,abs,pow,sqrt,min,max}=Math, tau=2*PI, clamp=(a,b,t)=>min(b,max(a,t))
let seed=25122026
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const tex=makeDecor(rand), limited=matchMedia('(prefers-reduced-motion: reduce)')
const boughs=[],beads=[],spheres=[],snow=[],lights=[],astral=[],dust=[],wishes=[],sparks=[]
let W,H,C,T,S,dpr,time=0,angle=0,velocity=0,drag=null,snowOn=true,mode=false,morph=0,freeze=0
// Soft, precomputed music intensity (20 samples per second). Keep playback native on phones.
const glowCurve=atob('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')
let warmth=0
function updateWarmth(dt){
  let level=0
  if(!audio.paused&&!audio.ended&&!audio.muted&&audio.readyState>=2){
    const t=min(audio.currentTime*20,glowCurve.length-1)
    const k=Math.floor(t),u=t-k
    level=((1-u)*glowCurve.charCodeAt(k)+u*glowCurve.charCodeAt(min(k+1,glowCurve.length-1)))/255
  }
  warmth+=(level-warmth)*(1-Math.exp(-dt*(level>warmth?11:6)))
}
const taper=y=>10+.39*y
const add=(list,y,r,a,data={})=>list.push({y,r,a,phase:rand()*tau,...data})
// Thirteen staggered branch whorls. Each bough slopes from its own central joint to the tip.
for(let row=0;row<13;row++){
  let t=(row+1)/13, y=20+493*pow(t,1.16)
  let count=10+Math.round(t*16)
  for(let i=0;i<count;i++){
    let a=tau*(i+rand()*.38)/count+row*2.4
    let radius=taper(y)*(.83+rand()*.19)
    add(boughs,y+(rand()-.5)*29,radius,a,{root:y-47-t*78-rand()*18,variant:~~(rand()*3),shade:rand(),small:false})
    add(boughs,y-13+rand()*15,radius*(.94+rand()*.17),a+1.7/count,{root:y-34-t*53-rand()*21,variant:~~(rand()*3),shade:rand(),small:true})
  }
}
for(let i=0;i<1120;i++){
  const y=29+485*pow(rand(),.66)
  add(lights,y,taper(y)*(.65+rand()*.43),rand()*tau,{size:.7+pow(rand(),3)*2.65,gold:rand()>.15})
}
// Two interwoven strands of illuminated golden beads.
for(let j=0;j<2;j++){
  let prev=null
  for(let i=0;i<=580;i++){
    const t=i/580,a=t*tau*4.55+1.34+j*.03
    const y=36+464*t+sin(a*2+.4)*3.5+j*(5+sin(a*1.3)*5.6)
    const r=taper(y)*1.04+5
    const link={y,r,a,prev,phase:rand()*tau,size:j?1.05:i%6?1.75:3.25,strand:j}
    beads.push(link);prev=link
  }
}
for(let row=0;row<10;row++){
  const y=70+row*47.1,n=4+row
  for(let i=0;i<n;i++){
    const a=tau*(i+rand()*.31)/n+row*2.06
    const h=y+(rand()-.5)*24
    const k=(i+row*5)%11, special=k===2||k===7
    const img=special?tex.bows[0]:k===5&&row>2?tex.candy:tex.balls[[0,1,0,2,3,1,1,0,4,0,2][k]]
    const size=(special?49:img===tex.candy?28:26+rand()*10)*(.71+.31*row/9)
    add(spheres,h,taper(h)*(.98+rand()*.12),a,{img,size,tilt:(rand()-.5)*(special?.54:.25),k})
  }
}
for(let i=0;i<142;i++){
  let h=48+rand()*475
  add(spheres,h,taper(h)*(.88+rand()*.18),rand()*tau,{img:tex.balls[i%2],size:8+rand()*8,tilt:0,k:i%2})
}
for(let i=0;i<350;i++){
  snow.push({x:rand(),y:rand(),size:.26+pow(rand(),2.8)*2.3,p:rand()*tau,speed:.24+rand()*.85})
}
for(let i=0;i<138;i++)astral.push({x:rand(),y:rand()*.7,phase:rand()*tau,size:rand()})
for(let i=0;i<416;i++){
  const y=28+rand()*572
  add(dust,y,(taper(y)+15)*(.93+rand()*.76),rand()*tau,{size:.3+rand()*1.4})
}
// The first point of each trajectory is on the tree, the second on a softly rounded heart.
for(let i=0;i<2920;i++){
  const a=(i+rand())/2920*tau,u=rand(),h=32+rand()*487,r=(u<.7?1:rand()*.21+.9)
  const fuzz=pow(rand(),2)*58
  add(wishes,h,taper(h)*(.45+rand()*.6),rand()*tau,{
    hx:229*pow(sin(a),3)*r+(rand()-.5)*fuzz,
    hy:243-14*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))*r+(rand()-.5)*fuzz,
    hz:(rand()-.5)*54,diameter:.78+pow(rand(),4)*2.85,amber:rand()>.33})
}
function resize(){
  const box=cv.getBoundingClientRect()
  W=box.width;H=box.height;C=W/2
  dpr=min(devicePixelRatio||1,2.25,sqrt(4200000/(W*H)))
  cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)
  let head=document.querySelector('header').getBoundingClientRect().bottom
  let foot=$('open').getBoundingClientRect().top
  const gap=foot-head
  S=min((gap-16)/671,W/523)
  T=head+(gap-545*S)*.50
  const valley=document.querySelector('.valley')
  valley.style.top=(T+514*S-valley.offsetHeight*.782)+'px'
  const size=max(48,94*S)
  Object.assign($('star').style,{left:C+'px',top:T+'px',height:size+'px',width:size+'px'})
  const wish=document.querySelector('.wish')
  wish.style.top=(T+251*S)+'px'
  wish.style.fontSize=(S*39)+'px'
  $('message').style.top=(T+191*S)+'px'
}
function stamp(img,x,y,w,h=w*img.height/img.width){c.drawImage(img,x-w/2,y-h/2,w,h)}
function dot(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
function ellipse(x,y,w,h,color){
  c.save();c.translate(x,y);c.scale(w,h)
  const g=c.createRadialGradient(0,0,.08,0,0,1);g.addColorStop(0,color);g.addColorStop(1,'transparent')
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
}
function sky(dt){
  for(const p of astral){
    if(p.y<.21&&Math.abs(p.x-.5)*W<max(220,H*.32))continue
    const v=.55+.4*sin(p.phase+time*1.36)
    c.globalAlpha=v
    if(p.size>.91)stamp(tex.sparkle,W*p.x,H*p.y,6+v*8)
    else dot(W*p.x,H*p.y,.5+p.size*.67,'#ffffea')
  }
  c.globalAlpha=1
  if(!limited.matches){
    const e=(time+9)%13
    if(e<1.5){
      const x=W*.83-e*H*.225,y=H*(.12+e*.1)
      c.globalAlpha=sin(PI*e/1.5)
      const grad=c.createLinearGradient(x,y,x+.14*H,y-.063*H)
      grad.addColorStop(0,'#fff9e3');grad.addColorStop(1,'#e0efff00')
      c.strokeStyle=grad;c.lineWidth=1.2;c.beginPath();c.moveTo(x,y);c.lineTo(x+.14*H,y-.063*H);c.stroke()
      stamp(tex.sparkle,x,y,19);c.globalAlpha=1
    }
  }
}
function blizzard(dt){
  if(!snowOn)return
  const n=clamp(97,350,W*H/3770)
  for(let i=0;i<n;i++){
    const f=snow[i],q=f.size
    f.y=(f.y+dt*f.speed*(18+q*24)/H)%1
    f.x=(f.x+dt*(4+q*4)/W)%1
    const x=f.x*(W+46)-23+sin(time*.6+f.p)*11,y=f.y*(H+12)-6
    c.globalAlpha=(.52+.22*sin(f.p+time))*(y<H*.18?.52:1)
    if(q>2.12){stamp(tex.ice,x,y,q*7);c.globalAlpha*=.64}
    dot(x,y,q,'#effaff')
  }
  c.globalAlpha=1
}
function project(o){
  const a=angle+o.a
  o.front=cos(a);o.z=o.front*o.r;o.X=sin(a)*o.r;o.Y=o.y+o.z*.114
}
function branch(b){
  const x=b.X,dy=b.Y-b.root
  const len=Math.hypot(x,dy),w=(b.small?.6:1)*(47+.144*b.y)*(.85+.15*abs(b.front))
  const shade=clamp(0,4,Math.floor((b.front+1)*1.23+b.shade*1.65+(b.small?.4:0)))
  const nx=x/len,ny=dy/len
  const ox=b.small?x*.47:x*.065,oy=b.root+(b.small?.44:.045)*dy
  const factor=b.small?.62:1.04
  c.save()
  c.transform(nx,ny,-ny,nx,ox,oy)
  c.drawImage(tex.firs[5*b.variant+shade],-len*.064,-w*.49,len*factor*1.15,w)
  c.restore()
}
function pine(){
  c.save()
  c.globalAlpha=1-clamp(0,1,morph*1.95)
  const shrink=1-.2*morph
  c.translate(0,265*(1-shrink));c.scale(shrink,shrink)
  const wood=c.createLinearGradient(-23,0,23,0)
  wood.addColorStop(0,'#2c1614');wood.addColorStop(.48,'#884329');wood.addColorStop(1,'#301714')
  c.fillStyle=wood;c.fillRect(-22,417,44,147)
  c.beginPath();c.moveTo(0,4);c.lineTo(-165,493);c.quadraticCurveTo(0,534,165,493)
  c.closePath();c.fillStyle='#041f20';c.fill()
  boughs.forEach(project)
  boughs.sort((a,b)=>a.z-b.z)
  for(const b of boughs)branch(b)
  c.restore()
  const alpha=1-clamp(0,1,morph*1.46)
  c.globalCompositeOperation='lighter'
  for(const o of lights){
    project(o)
    if(o.front<-.15)continue
    let q=.68+.3*sin(time*2.2+o.phase)
    c.globalAlpha=alpha*q*min(1,o.front+.47)*.83
    stamp(o.gold?tex.glow:tex.ice,o.X,o.Y,o.size*(o.gold?13+4.5*warmth:13))
    dot(o.X,o.Y,o.size*(q+.2),o.gold?'#fff1ab':'#edf8ff')
    if(o.size>2.64&&q>.85)stamp(tex.sparkle,o.X,o.Y,37*(q-.72)*3)
  }
  for(const p of beads){
    project(p)
    if(p.front<-.22)continue
    let v=(.82+.17*sin(p.phase+time*2.3))*min(1,p.front+.48)
    c.globalAlpha=alpha*v*(.51+.42*p.y/510+.07*warmth)
    if(p.prev&&p.prev.front>-.24){
      c.strokeStyle=p.strand?'#ffae424d':'#ffe586b0'
      c.lineWidth=p.strand?.74:1.12
      c.beginPath();c.moveTo(p.prev.X,p.prev.Y);c.lineTo(p.X,p.Y);c.stroke()
    }
    stamp(tex.glow,p.X,p.Y,p.size*(8.7+3.4*warmth))
    dot(p.X,p.Y,p.size*(p.front*.17+.86),'#fff3bd')
  }
  c.globalCompositeOperation='source-over'
  spheres.forEach(project);spheres.sort((a,b)=>a.z-b.z)
  for(const o of spheres){
    if(o.front<-.23)continue
    const size=o.size*(.93+o.front*.13)
    c.globalAlpha=alpha*min(1,(o.front+.23)*4)
    c.save();c.translate(o.X,o.Y);c.rotate(o.tilt+.055*sin(time*1.75+o.phase))
    stamp(o.img,0,0,size);c.restore()
    if(o.size>18&&sin(time*1.83+o.phase)>.83){
      c.globalCompositeOperation='lighter'
      c.globalAlpha*=.76;stamp(tex.sparkle,o.X-size*.18,o.Y-size*.16,size*.84)
      c.globalCompositeOperation='source-over'
    }
  }
  c.globalAlpha=1
}
function heart(){
  const beat=1+.018*sin(time*3.2)+.012*warmth
  c.globalCompositeOperation='lighter'
  for(const o of wishes){
    const j=clamp(0,1,morph*1.25-.25*(o.phase/tau)), f=j*j*(3-2*j)
    const wave=sin(f*PI),v=sin(time*2.2+o.phase)
    const x=sin(o.a+angle)*o.r*(1-f)+f*(o.hx*beat+o.hz*sin(angle)*.36)+wave*(85*sin(o.phase)+o.hx*.38)
    const y=o.y*(1-f)+f*(245+(o.hy-245)*beat+4*v)+wave*(65*cos(o.phase)-70)
    c.globalAlpha=min(1,j*4)*(.62+v*.35)
    if(o.diameter>1.53) stamp(o.amber?tex.glow:tex.rose,x,y,o.diameter*9)
    dot(x,y,o.diameter*.73,o.amber?'#ffdb87':'#ff655e')
    if(o.diameter>2.85&&v>.55)stamp(tex.sparkle,x,y,20*v)
  }
  c.globalAlpha=1;c.globalCompositeOperation='source-over'
}
function glints(){
  c.globalCompositeOperation='lighter'
  for(const o of dust){
    const clock=time*.65+o.phase
    const x=sin(o.a+angle*.6)*o.r*(1+.3*morph),y=o.y+7*cos(clock)
    const t=(sin(2*clock)+1)/2
    c.globalAlpha=(.23+.76*t)*(1-.58*morph)
    if(o.size>1.45)stamp(tex.sparkle,x,y,6+t*13)
    else{stamp(tex.glow,x,y,10*o.size);dot(x,y,o.size,'#ffdb77')}
  }
  c.globalAlpha=.76+.14*sin(time*2)+.09*warmth
  stamp(tex.glow,0,0,223+72*warmth)
  c.globalAlpha=1;c.globalCompositeOperation='source-over'
  const starSize=169+5*sin(time*2)+6*warmth
  stamp(tex.star,0,0,starSize)
  stamp(tex.sparkle,-12,-10,27+11*sin(time*3))
}
const boxes=[[-152,516,102,0,.9],[149,518,93,1,.97],[66,532,125,2,.95],[-69,533,95,3,1.12],[-123,555,74,1,.85],[139,558,83,0,.89],[2,554,76,0,.88]]
function gifts(){
  for(const [x,y,w,i,sy] of boxes){
    ellipse(x,y+w*.32*sy,w*.83,w*.18,'#00091de0')
    stamp(tex.gifts[i],x,y,w,w*.9*sy)
  }
}
function flash(x,y,n=26){
  if(limited.matches)return
  for(let j=0;j<n;j++){
    const a=rand()*tau,v=(.32+rand()*.68)*(n>40?235:136)
    sparks.push({x,y,vx:sin(a)*v,vy:cos(a)*v-62,life:0,span:.62+rand()*.85,size:rand()*14+9})
  }
}
function render(dt){
  const steady=limited.matches
  if(steady)warmth=0
  else updateWarmth(dt)
  time+=steady?0:dt
  if(!drag&&!steady){
    angle+=velocity*dt
    velocity*=Math.exp(-dt*3.8)
    if(time>freeze)angle+=dt*(mode?.035:.092)
  }
  morph=clamp(0,1,morph+(mode?1:-1)*(steady?1:dt*.83))
  c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H)
  sky(dt)
  c.save();c.translate(C,T);c.scale(S,S)
  ellipse(0,558,355,67,'#00081cd9')
  c.globalCompositeOperation='lighter'
  stamp(tex.glow,0,550,664,118)
  c.globalAlpha=.18;stamp(tex.glow,0,361,690,728)
  c.globalCompositeOperation='source-over';c.globalAlpha=1
  if(morph<.69)pine()
  if(morph>0)heart()
  gifts();glints()
  c.globalCompositeOperation='lighter'
  for(let i=sparks.length-1;i>=0;i--){
    const p=sparks[i];p.life+=dt
    if(p.life>=p.span){sparks.splice(i,1);continue}
    const t=p.life
    c.globalAlpha=1-t/p.span
    stamp(tex.sparkle,p.x+p.vx*t,p.y+p.vy*t+89*t*t,p.size)
  }
  c.restore()
  blizzard(steady?0:dt)
}
let last=0,raf=0
function draw(ms){
  raf=0
  const dt=min(.06,max(0,(ms-last)/1000));last=ms
  render(dt)
  if(!limited.matches&&!$('letter').open&&!document.hidden)requestFrame()
}
function requestFrame(){if(!raf)raf=requestAnimationFrame(draw)}
function layout(){resize();requestFrame()}
const words=['第一场雪，想和你一起看','丹丹宝宝，抱一下！','今天也比昨天更喜欢你','给你一颗甜甜的圣诞糖','想听你再叫我一声','你一笑，树上的灯都亮了','下一个圣诞，也要一起过']
let word=0,hide
function message(s){
  clearTimeout(hide)
  $('message').textContent=s;$('message').classList.add('show')
  hide=setTimeout(()=>$('message').classList.remove('show'),2250)
}
function transform(){
  mode=!mode;velocity=0;drag=null
  $('scene').classList.toggle('inLove',mode)
  document.querySelector('.wish').setAttribute('aria-hidden',!mode)
  $('star').setAttribute('aria-label',mode?'变回圣诞树':'点亮树顶星星，看看我的愿望')
  $('star').title=mode?'变回圣诞树':'点亮星星'
  $('message').classList.remove('show')
  flash(0,4,99);requestFrame()
}
function openLetter(){
  $('letter').showModal();$('letter').scrollTop=0
}
function tap(px,py){
  const x=(px-C)/S,y=(py-T)/S
  if(abs(x)<210&&y>496&&y<602){openLetter();return}
  if(mode||Math.hypot(x,y)<61){transform();return}
  if(y>9&&y<531&&abs(x)<taper(y)+46)message(words[word++%words.length])
  flash(x,y);requestFrame()
}
cv.addEventListener('pointerdown',e=>{
  if(drag||!e.isPrimary||e.button!==0)return
  cv.setPointerCapture(e.pointerId);velocity=0
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,last:e.clientX,stamp:e.timeStamp,move:false}
})
cv.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return
  if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6)drag.move=true
  if(!drag.move)return
  const d=(e.clientX-drag.last)/max(65,152*S)
  angle+=d;velocity=.4*velocity+.6*clamp(-6,6,d*1000/max(10,e.timeStamp-drag.stamp))
  drag.last=e.clientX;drag.stamp=e.timeStamp;requestFrame()
})
cv.addEventListener('pointerup',e=>{
  if(!drag||drag.id!==e.pointerId)return
  if(e.timeStamp-drag.stamp>90)velocity=0
  let simple=!drag.move;drag=null;freeze=time+1.55
  if(simple)tap(e.clientX,e.clientY)
})
cv.addEventListener('pointercancel',()=>{drag=null;velocity=0})
cv.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){angle+=(e.key==='ArrowLeft'?-.28:.28);requestFrame()}
  else if(e.key==='Enter'||e.key===' '){e.preventDefault();transform()}
})
// Some mobile browsers omit click after a horizontal swipe. Handle the tap once.
const star=$('star')
let touchStart=null, lastStarTap=-Infinity
star.onpointerdown=e=>{
  if(e.isPrimary&&e.pointerType==='touch')touchStart={id:e.pointerId,x:e.clientX,y:e.clientY}
}
star.onpointercancel=()=>{touchStart=null}
star.onpointerup=e=>{
  if(!touchStart||touchStart.id!==e.pointerId)return
  const start=touchStart
  touchStart=null
  lastStarTap=performance.now()
  if(Math.hypot(e.clientX-start.x,e.clientY-start.y)<14)transform()
}
star.onclick=e=>{
  if(e.detail===0||performance.now()-lastStarTap>600)transform()
}
$('back').onclick=transform
$('open').onclick=openLetter
$('close').onclick=()=>$('letter').close()
$('letter').onclick=e=>{if(e.target===$('letter'))$('letter').close()}
$('letter').onclose=requestFrame
$('snow').onclick=()=>{
  snowOn=!snowOn
  $('snow').setAttribute('aria-pressed',snowOn)
  $('snow').title=snowOn?'关闭飘雪':'开启飘雪';requestFrame()
}
const audio=$('box')
audio.volume=.68
function syncing(){
  $('music').setAttribute('aria-pressed',!audio.paused)
  $('music').title=audio.paused?'播放音乐':'暂停音乐'
}
audio.onplay=audio.onpause=syncing
$('music').onclick=async()=>{
  if(audio.paused){
    try{await audio.play()}catch{syncing();message('音乐暂时没能播放，请再点一下')}
  }else audio.pause()
}
document.querySelector('.wish').setAttribute('aria-hidden','true')
document.addEventListener('visibilitychange',()=>{if(!document.hidden)requestFrame()})
window.addEventListener('resize',layout)
limited.addEventListener?.('change',requestFrame)
layout()
document.fonts.ready.then(layout)
})()
