'use strict';
// Paint the small, reusable textures just once. All the branches, beads and ornaments
// have their own locations in the tree and turn with it.
function makeDecor(rand) {
  const pi=Math.PI, tau=pi*2
  function material(w,h,fn) {
    const im=document.createElement('canvas')
    im.width=w; im.height=h
    const c=im.getContext('2d')
    c.translate(w/2,h/2)
    c.lineCap=c.lineJoin='round'
    fn(c)
    return im
  }
  function circle(c,x,y,r,fill) {
    c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
  }
  function shape(c,path,fill,stroke,width=1) {
    const p=new Path2D(path)
    if(fill){c.fillStyle=fill;c.fill(p)}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p)}
  }
  function linear(c,x,y,X,Y,...stops){
    const grad=c.createLinearGradient(x,y,X,Y)
    stops.forEach((color,i)=>grad.addColorStop(i/(stops.length-1),color))
    return grad
  }
  function flare(r,g,b){
    return material(128,128,c=>{
      const a=c.createRadialGradient(0,0,0,0,0,64)
      ;[[0,1],[.1,.72],[.23,.42],[.45,.17],[.73,.047],[1,0]].forEach(([p,t])=>a.addColorStop(p,'rgba('+r+','+g+','+b+','+t+')'))
      circle(c,0,0,64,a)
    })
  }
  const glow=flare(255,155,44), rose=flare(255,48,56), ice=flare(181,219,255)
  const star=material(240,240,c=>{
    c.drawImage(glow,-120,-120,240,240)
    c.save()
    for(let i=0;i<38;i++){
      c.rotate(2.39996);c.globalAlpha=.13+rand()*.25
      const len=60+rand()*55
      shape(c,'M-3 0 L0 '+len+' L3 0Z',linear(c,0,0,0,len,'#ffe285','#ffca5466','#ffd77400'))
    }
    c.restore()
    const points=Array.from({length:10},(_,i)=>{
      const a=i*pi/5, r=i%2?25:58
      return [Math.sin(a)*r,-Math.cos(a)*r]
    })
    c.shadowBlur=20;c.shadowColor='#ffbd39'
    shape(c,'M'+points.join('L')+'Z','#fff497','#fff4ab',3);c.shadowBlur=0
    points.forEach(([x,y],i)=>{
      let q=points[(i+1)%10]
      shape(c,'M0 0 L'+[x,y]+'L'+q+'Z',linear(c,0,0,x,y,...(i%2?
        ['#fffbbe','#fffdd7','#ffe58c']:['#ffda67','#ffa829','#ffea8d'])), '#ffed9b',.75)
    })
    c.globalCompositeOperation='lighter'
    c.drawImage(glow,-39,-39,78,78)
  })
  const sparkle=material(128,128,c=>{
    c.drawImage(glow,-64,-64)
    for(let j=0;j<2;j++){
      shape(c,'M-58 0 Q-4 -2 0 -64 Q4 -2 58 0 Q4 2 0 64 Q-4 2 -58 0','#ffffe3')
      c.scale(.42,.42);c.rotate(.785)
    }
  })
  // A thin central stem, side shoots and individual silver-tipped fir needles.
  function fir(d) {
    return material(320,208,c=>{
      c.translate(-139,-9)
      const dark=['#031e20','#032621','#06362e','#064339','#135546']
      const mid=['#064032','#084d3a','#116353','#297858','#318574']
      const high=['#217156','#388963','#5fa782','#7caf90','#78bba3']
      const light=['#95b998','#a6c7b3','#bfdcd0','#cbede3','#d4f8ef']
      function shoot(x,y,L,a,amp) {
        const ca=Math.cos(a),sa=Math.sin(a)
        c.beginPath();c.moveTo(x,y);c.lineTo(x+ca*L,y+sa*L);c.strokeStyle=dark[d];c.lineWidth=4;c.stroke()
        for(let j=0;j<45;j++){
          let u=rand(),k=(rand()<.5?-1:1),b=a+k*(.22+rand()*.83)*(1-.34*u)
          let l=(12+rand()*23)*(1.15-.45*u)*amp
          let X=x+ca*L*u,Y=y+sa*L*u,col=rand()
          c.beginPath();c.moveTo(X,Y)
          c.lineTo(X+l*Math.cos(b),Y+l*Math.sin(b)+rand()*4)
          c.strokeStyle=col<.38?dark[d]:col<.86?mid[d]:high[d];c.lineWidth=1.5+rand()*2.7;c.stroke()
        }
        if(rand()<.22+d*.105){
          for(let j=0;j<17;j++){
            let u=rand()*.66+.34,X=x+ca*L*u,Y=y+sa*L*u
            c.beginPath();c.moveTo(X,Y-3)
            c.lineTo(X+Math.cos(a-.62)*15,Y+Math.sin(a-.62)*15-3)
            c.strokeStyle=rand()<.6?high[d]:light[d];c.lineWidth=1+rand()*2;c.stroke()
          }
        }
      }
      shape(c,'M2 0 Q115 -2 249 16',null,'#153329',10)
      for(let j=0;j<26;j++){
        const u=j/26, x=u*207, y=18*u*u
        const a=(j%2?1:-1)*(.35+rand()*.55)*(1-.5*u)
        shoot(x,y,(78+rand()*27)*(1-.4*u),a,.8+rand()*.4)
      }
      shoot(192,9,67,.08,1)
    })
  }
  const firs=Array.from({length:15},(_,i)=>fir(i%5))
  const red=['#fff7c7','#ff7d6b','#ef122e','#aa001c','#5d0016','#970628','#ff9472']
  const gold=['#ffffec','#fff6b5','#ffc74d','#b5650d','#864411','#e99c39','#ffe782']
  const pearl=['#ffffff','#fffbef','#fff4cf','#ead4ab','#a48261','#ddbd92','#ffffef']
  function ball(pal,pattern){
    return material(124,124,c=>{
      circle(c,0,4,53,'#04151e66')
      shape(c,'M-11 -42V-53H11V-42',linear(c,-11,0,11,0,'#845018','#fff0a4','#c08222','#864411'))
      const g=c.createRadialGradient(-19,-20,1,0,5,49)
      ;[0,.1,.29,.62,.82,.95,1].forEach((p,i)=>g.addColorStop(p,pal[i]))
      circle(c,0,5,49,g)
      if(pattern){
        shape(c,'M-48 -2 Q0 18 48 -2 M-47 13 Q0 35 47 13',null,'#ffdf8e',2)
        for(let i=-5;i<=5;i++){
          const x=9*i,y=16-x*x/230
          shape(c,'M'+x+' '+(y-6)+'l3 6 -3 6 -3 -6Z','#fff5cb')
        }
      }
      shape(c,'M-36 -14 Q-26 -33 -8 -30 Q-25 -16 -36 -14Z','#ffffefbb')
      circle(c,-25,-20,4.8,'#fffff9')
      circle(c,23,-21,4.5,'#fff5bdba')
      circle(c,32,-12,2.8,'#fffde0aa')
      shape(c,'M-19 44Q9 51 28 32 Q16 53 -19 44','#ffdc7770')
    })
  }
  const balls=[ball(red),ball(gold),ball(pearl),ball(red,true),ball(gold,true)]
  function ribbon(golden) {
    return material(198,152,c=>{
      const p=golden?gold:red
      const edge=golden?'#fff1ab':'#ffac5d'
      for(const sign of [1,-1]){
        c.save();c.scale(sign,1)
        const silk=linear(c,0,-37,0,35,p[4],p[2],p[1],p[3],p[4],p[1],p[3])
        shape(c,'M4 4 C29 10 24 39 69 51 L51 54 55 72 C20 64 18 35 4 4Z',linear(c,20,53,61,22,p[4],p[2],p[1],p[3],p[4]),edge,2)
        shape(c,'M5 5 C39 -20 75 -62 84 -24 Q108 49 60 32 Q38 20 5 7Z',silk,edge,2.5)
        shape(c,'M14 6 Q77 -8 84 20 Q81 48 14 6Z',linear(c,35,0,77,35,p[3],p[4],p[3],p[1]),edge,1.6)
        shape(c,'M15 1 Q59 -43 73 -35 Q62 -31 15 1',p[1]);c.restore()
      }
      shape(c,'M-11 -6 Q0 -13 13 -6 L12 19 Q0 25 -13 17Z',linear(c,-14,0,13,0,p[4],p[1],p[2],p[3]),edge,1.5)
    })
  }
  const bows=[ribbon(false),ribbon(true)]
  const candy=material(110,152,c=>{
    c.rotate(.31)
    c.lineWidth=17
    c.beginPath();c.moveTo(-15,65);c.lineTo(-15,-31);c.arc(6,-31,21,pi,tau)
    c.strokeStyle='#ffedce';c.stroke()
    c.lineCap='butt';c.setLineDash([12,11]);c.strokeStyle='#db1931';c.stroke()
    c.setLineDash([]);c.translate(-4,0)
    shape(c,'M-15 62V-31A21 21 0 0 1 27 -31',null,'#ffffff85',3)
  })
  function parcel(pal,bow,flip,pattern) {
    return material(240,216,c=>{
      c.translate(0,3);c.scale(flip,1)
      const strip=bow===0?red:gold
      function band(x1,y1,x2,y2){return linear(c,x1,y1,x2,y2,strip[3],strip[1],strip[2],strip[1],strip[4])}
      c.save();c.transform(1,.145,0,1,-103,-47)
      c.fillStyle=linear(c,20,0,128,106,pal[2],pal[3],pal[4]);c.fillRect(3,0,132,122)
      if(pattern){
        for(let x=14;x<133;x+=17)for(let y=19;y<119;y+=17)circle(c,x,y+x%2*8,1.9,'#ffdf9eb0')
      }
      c.fillStyle='#32092060';c.fillRect(3,26,132,6)
      c.fillStyle=linear(c,0,0,0,29,pal[1],pal[2],pal[3]);c.fillRect(0,0,136,27)
      c.fillStyle=band(54,0,81,0);c.fillRect(54,0,27,122)
      c.restore()
      c.save();c.transform(1,-.28,0,1,32,-27)
      c.fillStyle=linear(c,0,0,67,0,pal[3],pal[4]);c.fillRect(0,0,68,122)
      c.fillStyle='#20031266';c.fillRect(0,26,68,6)
      c.fillStyle=linear(c,0,0,0,27,pal[2],pal[3],pal[4]);c.fillRect(0,0,72,27)
      c.fillStyle=band(25,0,41,0);c.fillRect(25,0,16,122)
      c.restore()
      shape(c,'M-103 -47L-32 -67L104 -47L32 -27Z',linear(c,0,-66,0,-31,pal[3],pal[1]),pal[1])
      shape(c,'M-49 -39L21 -59L48 -56L-22 -35Z M-78 -54L57 -34L74 -39L-61 -59Z',strip[1])
      c.drawImage(bows[bow],-69,-107,138,96)
    })
  }
  const gifts=[parcel(red,1,1,true),parcel(gold,0,-1,false),parcel(red,1,-1,false),parcel(pearl,0,1,true)]
  return {firs,glow,rose,ice,sparkle,star,balls,bows,candy,gifts}
}
