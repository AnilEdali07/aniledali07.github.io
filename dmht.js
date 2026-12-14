// ME3 process sequence and observed microstructures: NASA/TM-2003-212181.
// Relative temperature only. Time is in animation seconds, not furnace seconds.
(() => {
  'use strict'
  const get = sel => document.querySelector(sel)
  const canvas = get('#thermal'), cover = get('#thermal-cover')
  const phases = [
    [0, 0, 'İnce taneli başlangıç diski', 'Kesitte ortadaki açıklık mil deliği, deliğin iki yanındaki kalın kesim ise göbek. Başlangıçta nikel esaslı ME3 disk, çevresi de dahil olmak üzere ince taneli.'],
    [3, 6, 'Göbeğin ısınmasını yavaşlatmak', 'Göbeğin üstüne ve altına iki silindirik metal blok yerleşiyor. Yalıtım kılıfları blokların fırında ısınmasını geciktiriyor. Üst bloktaki termokupl, göbeğe yakın bir noktada sıcaklığı izliyor.'],
    [7, 15.8, 'Çevre daha hızlı ısınıyor', 'NASA deneyinde fırın 1191 °C’ye ayarlandı. Çevre γ′ fazının çözünme eşiğini aşınca dış bölgede taneler büyüdü. Göbek eşik altında kaldı. Fırından çıkarma anında üst bloktaki termokupl 1149 °C gösteriyordu.'],
    [16, 19.5, 'Bloklardan ayırma ve yağda soğutma', 'Disk fırından çıktıktan sonra bloklar ayrıldı. Araştırmacılar diski bir dakikadan kısa sürede yağ banyosuna aktardı. Hızlı soğutma sırasında göbek ve çevre arasındaki sıcaklık farkı azaldı.'],
    [21, 24.5, 'Yaşlandırma ve havada soğutma', 'Araştırmacılar diski bloklar olmadan 815 °C’de 8 saat yaşlandırdı ve ardından havada soğuttu. Göbek ve dış çevrede farklı tane boyutları korundu.'],
    [27.5, 30, 'Tek disk, iki farklı tane yapısı', 'İnce taneli göbek, tekrarlı yükler altında yorulmaya direnç gösterdi. İri taneli çevre ise yüksek sıcaklıkta zamanla biriken kalıcı şekil değişimine, yani sürünmeye karşı dayanım sağladı.']
  ]
  const clamp = x => Math.min(1,Math.max(0,x))
  const ramp = (x,a,b) => { const t = clamp((x-a)/(b-a)); return t*t*(3-2*t) }
  // Axisymmetric radial heat balance. At the bore the radial heat flux is zero.
  // Volumes scale with radius and thickness. The rim also exchanges heat at its edge.
  const n=48, hz=60, states=[new Float64Array(n)], thickness=[]
  for(let i=0;i<n;i++) thickness[i]=1.33-.33*ramp(i/n,.18,.39)
  for(let j=1;j<=30*hz;j++) {
    const old=states[j-1], next=new Float64Array(n), t=j/hz
    const shields=ramp(t,3.1,5.7)*(1-ramp(t,16,17.4))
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

  const palette=[[65,117,163],[48,161,200],[107,180,171],[235,166,70],[251,91,28],[255,203,111]]
  function temp(v){
    let x=clamp(v)*5, i=Math.min(4,Math.floor(x))
    return 'rgb('+palette[i].map((a,k)=>Math.round(a+(palette[i+1][k]-a)*(x-i))).join(',')+')'
  }
  function render(target,t,poster=false) {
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
      if(poster)return
      g.fillStyle=clr;g.font='600 21px Manrope,Arial,sans-serif';g.textAlign=align;g.fillText(text,x,y)
    }
    function pointer(text,x,y,x2,y2){
      if(poster)return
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
        // A procedural grain boundary pattern, for location only.
        for(let k=0;k<2;k++){
          g.save()
          g.beginPath();g.rect(k?190:30,-35,k?90:160,70);g.clip()
          let size=k?14:3.8
          for(let j=-7;j<8;j++)for(let i=0;i<(k?6:24);i++){
            let x=(k?190:30)+size*1.732*(i+(j%2)*.5),y=j*size*1.5
            let pts=Array.from({length:7},(_,h)=>[x+size*Math.sin(h*Math.PI/3),y+size*Math.cos(h*Math.PI/3)])
            line(pts,'#19253470',.8)
          }
          g.restore()
        }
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
      pointer('Dış çevre',635,275,564,180)
    }else if(envelope<.04){
      if(quench>.6)label('Yağ banyosu',340,65,'center','#ffce8f')
      else{
        pointer(finished>.5?'İnce taneli göbek':'Göbek',53,72,274,166)
        pointer(finished>.5?'İri taneli çevre':'Dış çevre',633,72,565,168)
      }
      if(t<3.1)pointer('Mil deliği',158,282,340,193)
      else if(finished>.5)pointer('Geçiş kuşağı',468,272,528,194)
      else if(t>21.4 && t<25.1)label('Yaşlandırma',340,287,'center')
    }
  }

  let t=0, frame,prev=0,run=false,rate=1,lastPhase=-1
  const play=get('#runDM'), slider=get('#dm-time'), tabs=[...document.querySelectorAll('[data-dm]')]
  const show = x => {
    t=Math.min(30,Math.max(0,x));slider.value=String(t)
    const stage=phases.findLastIndex(p=>p[0]<=t)
    if(lastPhase!==stage){
      lastPhase=stage
      get('#dm-title').textContent=phases[stage][2]
      get('#dm-text').textContent=phases[stage][3]
      get('.tempkey').hidden=stage===5
      slider.setAttribute('aria-valuetext',phases[stage][2])
      tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===stage)))
    }
    render(canvas,t)
    play.textContent=run?'Duraklat':t>=30?'Tekrarla':'Oynat'
  }
  function tick(ts){
    if(!run)return
    const dt=prev?Math.min((ts-prev)/1000,.09):0
    prev=ts
    if(t+dt*rate>=30){stop();show(30);return}
    show(t+dt*rate)
    frame=requestAnimationFrame(tick)
  }
  function stop(){run=false;cancelAnimationFrame(frame);prev=0;play.textContent=t>=30?'Tekrarla':'Oynat'}
  function start(){if(t>=30)show(0);run=true;prev=0;frame=requestAnimationFrame(tick)}
  play.onclick=()=>run?stop():start()
  slider.oninput=()=>{stop();show(+slider.value)}
  tabs.forEach((b,i)=>b.onclick=()=>{
    stop();show(phases[i][1])
    const box=get('.simbox'), dialog=get('#project')
    const offset=box.getBoundingClientRect().top-get('.toolbar').getBoundingClientRect().bottom
    if(offset < 0) dialog.scrollTop += offset-8
  })
  get('#rateDM').onclick=e=>{rate=rate===1?2:rate===2?.5:1;e.currentTarget.textContent=String(rate).replace('.',',')+'×'}
  get('#resetDM').onclick=()=>{stop();show(0)}
  window.dmhtController={view(visible){
    stop()
    if(visible){
      show(0)
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches)start()
    }
  }}
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
  render(cover,15.65,true)
  show(0)
  document.fonts.ready.then(()=>render(canvas,t))
})()

