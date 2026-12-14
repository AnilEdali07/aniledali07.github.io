// ME3 process sequence and observed microstructures: NASA/TM-2003-212181.
// Relative temperature only. Time is in animation seconds, not furnace seconds.
(() => {
  'use strict'
  const get = sel => document.querySelector(sel)
  const canvas = get('#thermal')
  const phases = [
    [0,3.4,'Argonla atomizasyon','Argon jetleri erimiş ME3 akışını damlacıklara ayırıyor. Damlacıklar uçuş sırasında soğuyup katılaşarak küreye yakın metal tozları oluşturuyor.','Eriyik → Metal tozu'],
    [5,8.5,'Sıcak sıkıştırma','Isı ve basınç, toz parçacıkları arasındaki boşlukları azaltıyor. Parçacıklar birleşerek yoğun bir metal kütük oluşturuyor.','Metal tozu → Kütük'],
    [10,13.65,'Ekstrüzyon','İtici, sıcak kütüğü kalıp açıklığından geçiriyor. Metalin akış yönünde boyu uzarken kesit alanı küçülüyor.','Kesit küçülür · Boy uzar'],
    [15,19.35,'İzotermal dövme','Sıcak kütük, kendisine yakın sıcaklıktaki kalıplar arasında radyal yönde yayılıyor. Böylece diskin dövme taslağı şekilleniyor.','Kütük → Disk taslağı'],
    [20,21.5,'İnce taneli ME3 disk','NASA’nın çift mikroyapı deneyi, 14 inç çapında, ince taneli bir dövme diskle başlıyor. Eksenel kesitte göbek 50,8 mm, dış çember 38,1 mm kalınlığında.','NASA · DMHT deneyi'],
    [23,26.65,'Göbeğin yalıtılması','Yalıtım kılıflı iki metal blok göbeğe temas ediyor. Bloklar ısıyı emerek göbeğin ısınmasını geciktiriyor. Üst bloktaki termokupl çıkış anını belirliyor.','İki blok · Bir termokupl'],
    [27,35.8,'Bölgesel ısıtma','1191 °C’lik fırında dış çember γ′ çözünme eşiğini aşıyor. Göbek eşiğin altında kalıyor. Üst bloktaki termokupl 1149 °C’yi gösterdiğinde disk çıkarılıyor.','Fırın 1191 °C · Blok 1149 °C'],
    [36,39.4,'Yağda soğutma','Fırından çıkan disk ısıl bloklardan ayrılıp yağ banyosuna aktarılıyor. Blokların ayrılması dahil, fırından banyoya aktarım bir dakikadan kısa sürüyor.','Aktarım < 1 dakika'],
    [41,44.5,'Yaşlandırma','Disk, bloklar olmadan 815 °C’de sekiz saat bekletiliyor. Ardından havada soğuyor. Göbek ve dış çember arasındaki tane boyutu farkı korunuyor.','815 °C · 8 saat'],
    [47.5,50,'İki farklı tane yapısı','İnce taneli göbek tekrarlı yüklere, iri taneli dış çember yüksek sıcaklıkta sürünmeye direnç sağlıyor. Aradaki geçiş kuşağında iki yapı birlikte görülüyor.','Göbek ≈ 3 µm · Çember 32–45 µm']
  ]
  const clamp = x => Math.min(1,Math.max(0,x))
  const ramp = (x,a,b) => { const t = clamp((x-a)/(b-a)); return t*t*(3-2*t) }
  // Axisymmetric radial heat balance. At the bore the radial heat flux is zero.
  // Volumes scale with radius and thickness. The rim also exchanges heat at its edge.
  const n=48, hz=60, thickness=[]
  for(let i=0;i<n;i++) thickness[i]=1.33-.33*ramp(i/n,.18,.39)
  function balance(blocks,duration){
  const states=[new Float64Array(n)]
  for(let j=1;j<=duration*hz;j++) {
    const old=states[j-1], next=new Float64Array(n), t=j/hz
    const shields=blocks*ramp(t,3.1,5.7)*(1-ramp(t,16,17.4))
    let gas=0, h=.2
    if(t>=7 && t<16){gas=1;h=.39}
    else if(t>=17.5 && t<21){gas=0;h=1.98}
    else if(t>=21.4 && t<25.1){gas=.68;h=1.25}
    else if(t>=25.1){gas=0;h=1.04}
    for(let i=0;i<n;i++){
      const r=i+6.5, s=thickness[i], m=shields*(1-ramp(i/n,.31,.47))
      const qIn = i ? (r-.5)*Math.min(s,thickness[i-1])*(old[i-1]-old[i]) : 0
      const qOut = i<n-1 ? (r+.5)*Math.min(s,thickness[i+1])*(old[i+1]-old[i]) : 0
      const qEnv = r*h*(1-.28*m+(i===n-1?1:0))*(gas-old[i])
      next[i]=clamp(old[i]+(10*(qIn+qOut)+qEnv)/(hz*r*(s+3.7*m)))
    }
    states.push(next)
  }

  return states
  }
  const states=balance(1,30), bare=balance(0,16)

  // Sudbrack et al. (2012) describe the manufacturing sequence for ME3.
  // Animation coordinates are independent of the subsequent heat balance.
  function powder(target,t) {
    const g=target.getContext('2d'), step=Math.min(3,Math.floor(t/5)),u=t/5-step
    g.save()
    g.setTransform(target.width/680,0,0,target.height/340,0,0)
    const grad=(x,y,X,Y,...col)=>{
      const f=g.createLinearGradient(x,y,X,Y)
      col.forEach((c,i)=>f.addColorStop(i/(col.length-1),c))
      return f
    }
    function path(p,fill,stroke,width=1) {
      g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y))
      if(fill){g.closePath();g.fillStyle=fill;g.fill()}
      if(stroke){g.lineWidth=width;g.strokeStyle=stroke;g.stroke()}
    }
    function rect(x,y,w,h,c,r=0){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill()}
    function ellipse(x,y,a,b,c){g.beginPath();g.ellipse(x,y,a,b,0,0,Math.PI*2);g.fillStyle=c;g.fill()}
    function light(x,y,r,c){
      const f=g.createRadialGradient(x,y,1,x,y,r)
      f.addColorStop(0,c);f.addColorStop(1,'#ff671200')
      rect(x-r,y-r,r*2,2*r,f)
    }
    const metal=(x,X)=>grad(x,0,X,0,'#465569','#93a4b7','#cad6df','#8998aa','#3c495d','#718398')
    const heat=(x,X)=>grad(x,0,X,0,'#843621','#f96922','#ffb555','#f87829','#982d15','#e26124')
    const hot='#ffb869',ice='#79dcf5'
    function pin(s,x,y,a,b,c='#ecf3fa'){
      const right=x>340
      g.font='650 22px Manrope,Arial,sans-serif';g.textAlign=right?'right':'left'
      g.fillStyle=c;g.fillText(s,x,y)
      path([[x,y+9],[a+(right?28:-28),y+9],[a,b]],null,c,1.4);ellipse(a,b,3.5,3.5,c)
    }
    function arrow(x,y,d,a=0,c=hot){
      g.save();g.translate(x,y);g.rotate(a)
      path([[0,-2],[d-11,-2],[d-11,-7],[d,0],[d-11,7],[d-11,2],[0,2]],c);g.restore()
    }
    function noise(i){const v=Math.sin(i*267.34+4.36)*5413.09;return v-Math.floor(v)}
    rect(0,0,680,340,grad(0,0,0,340,'#10161e','#1b2531','#10161e'))
    for(let x=0;x<680;x+=34)rect(x,0,1,340,'#ffffff09')
    for(let y=0;y<340;y+=34)rect(0,y,680,1,'#ffffff09')
    if(step===0){
      // Intersecting gas jets and a diverging, cooling spray.
      light(340,107,144,'#fa6c273f')
      path([[226,0],[244,54],[315,74],[323,99],[357,99],[365,74],[436,54],[454,0]],metal(226,454))
      path([[238,0],[254,45],[325,65],[334,97],[346,97],[355,65],[426,45],[442,0]],'#39221a')
      const surface=12+u*19
      path([[243+6*u,surface],[255,43],[329,64],[336,101],[344,101],[351,64],[425,43],[437-6*u,surface]],grad(0,7,0,90,'#ffe188','#ff8727','#fe5d16'))
      ellipse(340,surface,97-6*u,8,'#ffcb63')
      rect(336,76,8,57,'#ffb547',4);rect(338,82,3,49,'#fff6bd',2)
      for(let sign of [-1,1]){
        g.save();g.translate(340,132);g.scale(sign,1);g.rotate(-.50)
        rect(45,-14,108,28,grad(0,-14,0,14,'#4c637b','#c5d6df','#536578'),4)
        rect(43,-6,109,12,'#245779')
        for(let i=0;i<13;i++){
          let f=(i/13+u*7)%1
          path([[145-f*149,noise(i)*8-4],[132-f*149,noise(i)*8-4]],null,ice,1.4)
        }
        path([[46,-6],[-16,-14],[-16,14],[46,6]],grad(-16,0,46,0,'#42cfff00','#63d8ff9a'))
        g.restore()
      }
      const base=282-37*u
      rect(191,236,10,79,metal(191,201),2);rect(479,236,10,79,metal(479,489),2)
      rect(191,308,298,10,metal(191,489),3)
      for(let i=0;i<550;i++){
        const x=(noise(i)-.5)*262, v=(u*(3.1+noise(i+2))+noise(i*3+1))%1
        const y=134+184*(.6*v+.4*v*v),a=1.25+noise(i+5)*2.2,b=340+x*v
        if(y>=base+Math.abs(b-340)*.18)continue
        ellipse(b,y,a,a,v<.34?'#ffbe55':v<.57?'#fb7c35':v<.76?'#df9969':'#9badc1')
      }
      path([[201,308],[201,base+24],[340,base],[479,base+24],[479,308]],metal(201,479))
      for(let i=0;i<700;i++){
        let x=204+272*noise(i), y=306-62*noise(i+833)
        if(y>base+Math.abs(x-340)*.18)ellipse(x,y,2.25,2.25,noise(i+579)>.5?'#d3dbe2':'#6e8198')
      }
      pin('ME3 eriyiği',33,38,291,36,hot);pin('Argon jeti',647,58,407,96,ice)
      pin('Damlacıklar',34,175,306,195);pin('Metal tozu',647,268,437,299)
    }else if(step===1){
      const f=ramp(u,.08,.91),top=94+74*f
      light(340,184,206,'#ff5b2236')
      for(let x of [202,454]){
        rect(x,62,24,225,metal(x,x+24),2)
        for(let j=0;j<14;j++)rect(x===202?190:485,70+15*j,6,10,'#ff8744',3)
      }
      rect(199,278,282,30,metal(199,481),3)
      rect(259,0,162,top-32,metal(259,421));rect(226,top-34,228,34,metal(226,454),2)
      rect(226,top,228,278-top,grad(226,0,454,0,'#9e3c19','#ee702c','#bb4723'))
      g.save();g.beginPath();g.rect(226,top,228,278-top);g.clip()
      for(let j=0;j<18;j++)for(let i=0;i<22;i++){
        const k=j*22+i,x=229+10.6*i+(j%2)*5+2*noise(k), y=top+(j+.48)*(278-top)/18
        ellipse(x,y,4+1.55*f+noise(k+3),4.5+noise(k+2),noise(k)>.55?'#ffaf55':'#eb813b')
        ellipse(x-1,y-1.4,1.6,.95,'#ffda9c88')
      }
      g.globalAlpha=.10+.77*f;rect(226,top,228,278-top,heat(226,454));g.restore()
      arrow(300,8,top-51,Math.PI/2,'#182334');arrow(380,8,top-51,Math.PI/2,'#182334')
      pin('Basınç',35,46,246,top-17);pin('Isı',645,93,489,149,hot)
      pin(f<.5?'Toz yatağı':'Sıkışan toz',34,217,275,218);pin('Kalıp',648,260,468,246)
    }else if(step===2){
      const f=ramp(u,0,1),x=109+111*f, end=418+(x-83)*1.69
      light(396,170,185,'#f872254d')
      rect(35,154,x-35,32,grad(0,154,0,186,'#475363','#d5dce2','#475363'))
      rect(x-39,118,39,104,grad(0,118,0,222,'#657185','#ced5de','#465467'))
      for(let side of [-1,1]){
        g.save();g.translate(0,170);g.scale(1,side)
        path([[40,52],[330,52],[381,40],[414,40],[414,88],[40,88]],grad(0,40,0,88,'#39495e','#97a6b4','#425267'))
        rect(307,53,19,34,'#2f3d50');rect(396,40,18,48,metal(396,414))
        g.restore()
      }
      path([[x,119],[330,119],[381,131],[end,131],[end,209],[381,209],[330,221],[x,221]],grad(0,119,0,221,'#943e24','#fc8b37','#ffbd61','#ef7026','#85351c'))
      ellipse(end,170,9,39,heat(end-9,end+9))
      for(let l=-2;l<=2;l++){
        for(let j=0;j<18;j++){
          let a=x+(end-x)*((j/18+u*.62)%1)
          let b=Math.min(a+15,end)
          path([[a,170+l*(20-5*ramp(a,330,381))],[b,170+l*(20-5*ramp(b,330,381))]],null,'#802e2277',2)
        }
      }
      arrow(46,170,x-92,0,'#202c3a')
      pin('Sıcak kütük',35,46,x+54,146,hot);pin('Kalıp',638,74,379,111)
      pin('İtici',38,276,x-14,200);pin('Daralan kesit',642,263,end-27,191,hot)
    }else{
      const f=ramp(u,.14,.91),h=144-f*102,rx=100*Math.sqrt(144/h),ry=rx*.18,cy=229-h,dy=34*(1-ramp(u,0,.14))+32*ramp(u,.91,1)
      function die(y){
        rect(114,y,452,40,metal(114,566),3)
        ellipse(340,y+40,226,36,metal(114,566));ellipse(340,y,226,36,grad(0,y-36,0,y+36,'#3e4f65','#9eafbd','#546276'))
        for(let i=0;i<3;i++){
          g.beginPath();g.ellipse(340,y+14+8*i,226,36,0,0,Math.PI)
          g.lineWidth=2;g.strokeStyle='#fc7a38';g.stroke()
        }
      }
      die(229);light(340,220,238,'#ff691723')
      ellipse(340,229,rx,ry,heat(340-rx,340+rx));rect(340-rx,cy,rx*2,h,heat(340-rx,340+rx))
      ellipse(340,cy,rx,ry,'#ffca72')
      for(let k=1;k<=4;k++){
        g.beginPath();g.ellipse(340,cy+h*k/5,rx,ry,0,0,Math.PI)
        g.lineWidth=1.6;g.strokeStyle='#74331066';g.stroke()
      }
      rect(216,-50,248,cy+20-dy,metal(216,464));die(cy-40-dy)
      arrow(340,7,Math.max(21,cy-dy-73),Math.PI/2,'#f8fbff')
      for(let d of [-1,1])arrow(340+d*(rx+12),cy+.62*h,48+22*f,d>0?0:Math.PI)
      pin('Üst kalıp',31,60,183,cy-dy+12)
      pin('Alt kalıp',649,293,531,263)
      pin(f<.5?'Kütük':'Disk',38,255,340-rx*.77,cy+.75*h+10,hot)
    }
    g.restore()
  }

  const palette=[[65,117,163],[48,161,200],[107,180,171],[235,166,70],[251,91,28],[255,203,111]]
  function temp(v){
    let x=clamp(v)*5, i=Math.min(4,Math.floor(x))
    return 'rgb('+palette[i].map((a,k)=>Math.round(a+(palette[i+1][k]-a)*(x-i))).join(',')+')'
  }
  // An illustrative, seeded Voronoi overlay. The measured grain sizes are
  // reported alongside the micrographs and are independent of this texture.
  let grainMap
  function grains(){
    if(grainMap)return grainMap
    const c=document.createElement('canvas'); c.width=1024;c.height=288
    const g=c.getContext('2d'), seeds=[]
    let seed=3737
    function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
    for(let x=-8;x<286;){
      const step=4.3+3.6*ramp(x,45,157)+13*ramp(x,147,204)
      for(let y=-35-step;y<50+step;y+=step){
        const xx=x+step*(rand()-.5)*.89,yy=y+step*(rand()-.5)*.91
        seeds.push([xx,yy])
        if(x>150&&x<192&&rand()<.38)seeds.push([xx+step*.45,yy+step*.25])
      }
      x+=step
    }
    g.setTransform(4,0,0,4,-104,144)
    g.lineWidth=.39;g.strokeStyle='rgba(4,23,41,.65)'
    for(const [x,y] of seeds){
      if(x<12||Math.abs(y)>63)continue
      let poly=[[24,-40],[285,-40],[285,40],[24,40]]
      for(let j=0;j<seeds.length&&poly.length;j++){
        const [xx,yy]=seeds[j],dx=xx-x,dy=yy-y
        if((!dx&&!dy)||Math.abs(dx)>53||Math.abs(dy)>53)continue
        const limit=(dx*(x+xx)+dy*(y+yy))*.5
        const next=[]
        let a=poly.at(-1),da=a[0]*dx+a[1]*dy-limit
        for(const b of poly){
          const db=b[0]*dx+b[1]*dy-limit
          if((da>0)!==(db>0)){
            let f=da/(da-db)
            next.push([a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1])])
          }
          if(db<=0)next.push(b)
          a=b;da=db
        }
        poly=next
      }
      if(poly.length){
        g.beginPath();poly.forEach(([a,b])=>g.lineTo(a,b));g.closePath()
        g.fillStyle=rand()<.5?'rgba(246,252,255,'+(.15*rand())+')':'rgba(0,11,25,'+(.13*rand())+')'
        g.fill();g.stroke()
      }
    }
    grainMap=c;return c
  }
  function render(target,t) {
    const g=target.getContext('2d'), a=states[Math.round(t*hz)]
    g.setTransform(target.width/680,0,0,target.height/340,0,0)
    const gradient=(x,y,xx,yy,stops)=>{
      const paint=g.createLinearGradient(x,y,xx,yy)
      stops.forEach((c,i)=>paint.addColorStop(i/(stops.length-1),c))
      return paint
    }
    function line(pts,color,width=1){
      g.beginPath()
      pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p))
      g.lineWidth=width;g.strokeStyle=color;g.stroke()
    }
    function rect(x,y,w,h,c,r=0){
      g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()
    }
    function label(text,x,y,align='left',clr='#e3e9ef'){
      g.fillStyle=clr;g.font='600 21px Manrope,Arial,sans-serif';g.textAlign=align;g.fillText(text,x,y)
    }
    function pointer(text,x,y,x2,y2){
      const sign=x>340?1:-1
      const ex=x2+sign*24
      line([[x2,y2],[ex,y],[x,y]],'#c8d0db',1.3)
      rect(x2-4,y2-4,8,8,'#fff',4)
      label(text,x,y>230?y+23:y-8,sign===1?'right':'left')
    }
    const centre=179
    const envelope=ramp(t,3,6)*(1-ramp(t,16,17.5))
    const hot=ramp(t,7,10)*(1-ramp(t,16,17))+.6*ramp(t,21.4,23)*(1-ramp(t,25,26))
    const quench=ramp(t,17.4,18.6)*(1-ramp(t,20.2,21))
    rect(0,0,680,340,gradient(0,0,0,340,['#10161e','#1c2530','#10161e']))
    for(let x=0;x<680;x+=34)line([[x,0],[x,340]],'#ffffff09')
    for(let y=0;y<340;y+=34)line([[0,y],[680,y]],'#ffffff09')
    if(hot>0){
      g.save();g.globalAlpha=hot
      for(let x of [0,680]){
        let glow=g.createRadialGradient(x,165,6,x,165,340)
        glow.addColorStop(0,'rgba(255,87,12,.45)');glow.addColorStop(1,'rgba(243,82,9,0)')
        rect(0,0,680,340,glow)
        for(let j=0;j<10;j++)rect(x?659:12,31+28*j,9,19,'#ff9752',4)
      }
      g.restore()
    }
    g.setLineDash([5,6]);line([[340,10],[340,330]],'#ffffff55');g.setLineDash([])
    function block(dir){
      if(envelope<=0)return
      g.save()
      g.translate(340,centre+dir*(35+168*(1-envelope)))
      g.scale(1,dir)
      rect(-151,0,302,102,'#283445',5)
      g.save()
      g.beginPath();g.rect(-150,0,300,101);g.clip()
      for(let x=-260;x<160;x+=8)line([[x,0],[x+106,106]],'#758295',2)
      g.restore()
      rect(-116,0,232,78,'#121822',3)
      rect(-113,1,226,73,gradient(-113,0,113,0,['#4b5768','#959fab','#c1cad5','#87919e','#445266']),2)
      g.fillStyle=temp(a[0]);g.globalAlpha=.32+a[0]*.35;g.fillRect(-113,1,226,73);g.globalAlpha=1
      if(dir<0){
        line([[42,9],[42,132],[98,132]],'#141d26',6)
        line([[42,9],[42,132],[98,132]],'#ff9847',3)
        rect(37,4,10,10,'#f7752e',5)
      }
      g.restore()
    }
    block(1)
    // Visible rear half of the annular face, the front half is cut away.
    const upper=centre-26
    g.save();g.translate(340,upper);g.scale(1,.22)
    g.beginPath();g.arc(0,0,280,Math.PI,Math.PI*2);g.lineTo(0,0);g.closePath()
    const radial=g.createRadialGradient(0,0,30,0,0,280)
    for(let k=0;k<n;k++)radial.addColorStop(k/(n-1),temp(a[k]))
    g.fillStyle=radial;g.fill()
    g.save();g.clip()
    g.fillStyle=gradient(-280,0,280,0,['#10203b88','#ffffff34','#08172a70','#ffffff70','#07111e82','#ffffff50','#07152774'])
    g.fillRect(-280,-280,560,280)
    for(let i=38;i<=280;i+=7){g.beginPath();g.arc(0,0,i,Math.PI,2*Math.PI);g.strokeStyle='#ffffff21';g.lineWidth=1.5;g.stroke()}
    g.restore();g.restore()
    g.fillStyle='#0d1620';g.beginPath();g.ellipse(340,centre-33,30,9,0,0,Math.PI*2);g.fill()
    rect(310,centre-33,60,67,gradient(310,0,370,0,['#112536','#233344','#08111c']))
    const finished=ramp(t,27.5,29)
    for(let dir of [-1,1]){
      g.save();g.translate(340,centre);g.scale(dir,1)
      g.beginPath();g.moveTo(30,-35);g.lineTo(89,-35);g.bezierCurveTo(109,-35,128,-26,154,-26)
      g.lineTo(270,-26);g.quadraticCurveTo(280,-26,280,-16);g.lineTo(280,16)
      g.quadraticCurveTo(280,26,270,26);g.lineTo(154,26);g.bezierCurveTo(128,26,109,35,89,35);g.lineTo(30,35);g.closePath()
      g.save();g.clip()
      const layer=g.createLinearGradient(30,0,280,0)
      a.forEach((u,i)=>layer.addColorStop(i/(n-1),temp(u)))
      g.fillStyle=layer;g.fillRect(28,-36,254,72)
      if(finished){
        g.globalAlpha=finished
        g.fillStyle=gradient(25,0,280,0,['#3378ad','#438bb4','#579496','#bd895d','#ee7542'])
        g.fillRect(28,-36,254,72)
        g.drawImage(grains(),26,-36,256,72)
        g.globalAlpha=1
      }
      g.fillStyle=gradient(0,-35,0,35,['#ffffff38','#ffffff00','#00000011','#10162048']);g.fillRect(28,-35,254,70)
      g.restore();if(!finished){g.lineWidth=1.5;g.strokeStyle='#d3e0eeaa';g.stroke()}
      g.restore()
    }
    block(-1)
    if(quench>0){
      const y=338-quench*241
      rect(25,y,630,342-y,gradient(0,y,0,340,['#bd8a3444','#694616bb']))
      line([[25,y],[655,y]],'#ffc056',2)
      for(let k=0;k<52;k++){
        let v=(k*.618+t*(.41+.012*(k%8)))%1
        g.beginPath();g.arc(51+(k*93.7)%578+3*Math.sin(t*9+k),y+v*(335-y),1+(k%5)*.7,0,7);g.lineWidth=1;g.strokeStyle='#ffdb9e99';g.stroke()
      }
    }
    if(envelope>.97){
      pointer('Isıl blok',45,68,261,107)
      pointer('Termokupl',637,65,382,104)
      pointer('Yalıtım kılıfı',44,282,201,242)
      pointer('Dış çember',635,275,564,180)
    }else if(envelope<.04){
      if(quench>.6)label('Yağ banyosu',340,65,'center','#ffce8f')
      else{
        pointer(finished>.5?'İnce taneli göbek':'Göbek',53,72,274,166)
        pointer(finished>.5?'İri taneli çember':'Dış çember',633,72,565,168)
      }
      if(t<3.1)pointer('Mil deliği',158,282,340,193)
      else if(finished>.5)pointer('Geçiş kuşağı',468,272,539,194)
      else if(t>21.4 && t<25.1)label('Yaşlandırma',340,287,'center')
    }
  }

  const diskBox=get('#hp-rotor')
  const descriptions=[
    ['HPT diski','Kanatlar dış çembere bağlanır. Gövde, dış çember ile mil çevresindeki kalın göbeği birleştirir.'],
    ['Mil deliği','Diskin dönme ekseni bu açıklığın merkezinden geçer. Deliğin çevresindeki malzeme göbeği oluşturur.'],
    ['Göbek','Göbek, mil deliğini çevreleyen kalın bölgedir. Motorun her hızlanma ve yavaşlamasında bu bölgedeki mekanik yük değişir.'],
    ['Gövde','Daha ince olan gövde, kanatların ve dış çemberin dönmesinden doğan yükleri göbeğe aktarır.'],
    ['Dış çember','Kanat kökleri bu bölgeye oturur. Çember, sıcak gaz akışına göbekten daha yakındır. Yüksek sıcaklıkta sürünme dayanımı önem kazanır.'],
    ['Kanat kökü yuvası','Çam ağacı biçimli yuvanın kademeli yan yüzeyleri kanat köküyle temas eder. Kanadın dönme yükü bu yüzeylerden diske aktarılır.'],
    ['Çeyrek kesit','Kesitte kalın göbekten ince gövdeye, ardından kanat yuvalarını taşıyan dış çembere geçiş görülür. Mavi göbek tarafını, turuncu dış çemberi işaretliyor.']
  ]
  const views=[...document.querySelectorAll('[data-part-view]')]
  window.diskPick=i=>{
    diskBox.dataset.part=i
    views.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))
    get('#hp-field').textContent=descriptions[i][0]
    get('#hp-describe').textContent=descriptions[i][1]
    if(window.disk3D&&diskBox.classList.contains('hp-webgl'))window.disk3D.select(i)
    else {
      get('#hp-static').src='gorseller/hpt-'+i+'.webp'
      get('#hp-static').alt=descriptions[i].join(' · ')
    }
  }
  views.forEach((b,i)=>b.onclick=()=>{window.diskPick(i);reveal(diskBox)})
  let loaded=false
  function mount(){
    if(loaded||!window.WebGL2RenderingContext)return
    const test=document.createElement('canvas').getContext('webgl2')
    if(!test)return
    test.getExtension('WEBGL_lose_context')?.loseContext()
    const s=document.createElement('script')
    s.src='hpt-3d.js?v=1';s.async=true
    document.head.appendChild(s);loaded=true
  }
  let waitForPlayer=false
  const observe=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.target===diskBox){if(!entry.isIntersecting)window.disk3D?.stop()}
      else if(waitForPlayer&&entry.intersectionRatio>.55){
        waitForPlayer=false
        if(!run&&t===0&&!matchMedia('(prefers-reduced-motion: reduce)').matches)start()
      }else if(!entry.isIntersecting&&run){
        // An observer message can describe an earlier scroll position.
        // Resolve the current viewport before pausing a newly selected chapter.
        const box=entry.target.getBoundingClientRect(),panel=get('#project').getBoundingClientRect()
        if(box.top>=panel.bottom||box.bottom<=panel.top)stop()
      }
    }
  },{threshold:[0,.56]})
  observe.observe(diskBox);observe.observe(get('#hp-player'))
  let t=0, frame,prev=0,run=false,rate=1,lastPhase=-1
  const play=get('#runDM'),slider=get('#dm-time'),tabs=[...document.querySelectorAll('[data-dm]')]
  function draw(){
    if(t<20) powder(canvas,t)
    else render(canvas,t-20)
  }
  const show = x => {
    t=Math.min(50,Math.max(0,x));slider.value=String(t)
    const stage=phases.findLastIndex(p=>p[0]<=t)
    if(lastPhase!==stage){
      lastPhase=stage
      const [,,title,detail,fact]=phases[stage],name=stage<4?'Toz metalurjisi':'Isıl işlem'
      get('#dm-step').textContent=String(stage+1).padStart(2,'0')+' / 10  ·  '+name
      get('#dm-title').textContent=title
      get('#dm-text').textContent=detail
      get('#dm-fact').textContent=fact
      get('.tempkey').hidden=stage<4||stage===9
      get('#dm-visual').textContent=stage===9?'Tane yapısı':stage<4?'ME3':''
      get('#dm-visual').hidden=stage>=4&&stage!==9
      slider.setAttribute('aria-valuetext',name+' · '+title)
      canvas.setAttribute('aria-label',title+' — '+detail)
      tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===stage)))
    }
    draw()
    play.textContent=run?'Duraklat':t>=50?'Tekrarla':'Oynat'
  }
  function tick(ts){
    if(!run)return
    const dt=prev?Math.min((ts-prev)/1000,.09):0
    prev=ts
    if(t+dt*rate>=50){stop();show(50);return}
    show(t+dt*rate)
    frame=requestAnimationFrame(tick)
  }
  function stop(){run=false;cancelAnimationFrame(frame);prev=0;play.textContent=t>=50?'Tekrarla':'Oynat'}
  function start(){
    waitForPlayer=false
    if(t>=50)show(0)
    run=true;prev=0;play.textContent='Duraklat';frame=requestAnimationFrame(tick)
  }
  play.onclick=()=>run?stop():start()
  slider.oninput=()=>{stop();show(+slider.value)}
  function reveal(el,force=false){
    const offset=el.getBoundingClientRect().top-get('#project .toolbar').getBoundingClientRect().bottom
    if(offset<0||force)get('#project').scrollTop+=offset-12
  }
  tabs.forEach((b,i)=>b.onclick=()=>{stop();show(phases[i][1]);reveal(get('#hp-player'))})
  document.querySelectorAll('[data-hp-jump]').forEach(btn=>btn.onclick=()=>{
    const id=btn.dataset.hpJump
    stop()
    waitForPlayer=false
    if(id==='rotor'){reveal(diskBox,true);views[0].focus({preventScroll:true});return}
    if(id==='blocks'||id==='powder'){
      show(id==='blocks'?23:0)
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches)start()
      else show(phases[id==='blocks'?5:0][1])
      reveal(get('#hp-player'),true);play.focus({preventScroll:true})
    }else{
      const target=get('#hp-'+id)
      reveal(target,true);target.querySelector('h3').focus({preventScroll:true})
    }
  })
  get('#rateDM').onclick=e=>{rate=rate===1?2:rate===2?.5:1;e.currentTarget.textContent=String(rate).replace('.',',')+'×'}
  get('#resetDM').onclick=()=>{stop();show(0)}
  window.dmhtController={view(visible){
    stop()
    window.disk3D?.stop()
    waitForPlayer=visible
    if(visible){
      mount();show(0)
    }
  }}
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})

  show(0)
  document.fonts.ready.then(draw)

  // Compare like-for-like model runs at the same point in the heating stage.
  const heatSlider=get('#hp-heating'), fmt=x=>x.toFixed(2).replace('.',',')
  let point=0
  const pts=[...document.querySelectorAll('[data-point]')]
  pts.forEach(b=>b.onclick=()=>{
    point=Number(b.dataset.point)
    pts.forEach(p=>p.setAttribute('aria-pressed',String(p===b)))
    chart()
  })
  function chart(){
    const when=7*hz-1+Number(heatSlider.value)
    const a=states[when], b=bare[when]
    const points=values=>Array.from(values,(v,k)=>(k*800/(n-1)).toFixed(2)+','+((1-v)*190).toFixed(2))
    const l1=points(a),l2=points(b)
    get('#hp-with').setAttribute('d','M'+l1.join('L'))
    get('#hp-without').setAttribute('d','M'+l2.join('L'))
    get('#hp-gap').setAttribute('d','M'+l1.concat(l2.reverse()).join('L')+'Z')
    for(const el of ['#hp-line','#hp-dot1','#hp-dot2'])get(el).style.left=100*point/(n-1)+'%'
    get('#hp-dot1').style.top=100*(1-a[point])+'%'
    get('#hp-dot2').style.top=100*(1-b[point])+'%'
    get('#hp-reading').innerHTML='<b>'+pts.find(p=>Number(p.dataset.point)===point).textContent+'</b><span>Bloklu '+fmt(a[point])+'</span><span>Bloksuz '+fmt(b[point])+'</span>'
    heatSlider.setAttribute('aria-valuetext','Isıtma adımı '+heatSlider.value+' / '+heatSlider.max+' · '+get('#hp-reading').innerText)
  }
  heatSlider.oninput=chart
  chart()

  // Experimental results from Gayda, Gabb & Kantzos (2003), table I.
  const experiments=[[[11,16],[294,360]],[[0.2],[80,123]]]
  const fatigue=[['1,0–2,3 milyon',3],['295–350 bin',2],['180 bin',1],['133 bin',1],['17 bin',1]]
  function group(attr,callback){
    const buttons=[...document.querySelectorAll('[data-'+attr+']')]
    function pick(i){
      buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))
      callback(i)
    }
    buttons.forEach((b,k)=>b.onclick=()=>pick(k));pick(0)
  }
  group('creep',i=>{
    const sample=experiments[i],max=Math.max(...sample.flat())
    get('#hp-bars').innerHTML=sample.map((row,k)=>
      '<div><b>'+(k?'Dış çember':'Göbek')+'</b>'+row.map((v,j)=>
        '<div class="hp-mark"><i aria-hidden="true" style="width:'+100*v/max+'%"></i><span><span class="sr">Numune '+(j+1)+' · </span>'+String(v).replace('.',',')+' saat</span></div>').join('')+'</div>').join('')
  })
  // Approximate readings from Figure 11, black symbols (DMHT bore) only.
  group('strain',i=>{
    get('#hp-cycles').textContent='≈ '+fatigue[i][0]+' çevrim'
    get('#hp-count').textContent='ME3 göbek · '+fatigue[i][1]+' numune'
  })
})()
