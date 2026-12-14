;(() => {
  'use strict'
  const root = document.querySelector('.shrink-demo')
  if (!root) return
  const el = id => root.querySelector('#sf-' + id)
  const tabs = [...root.querySelectorAll('.sf-tabs button')]
  const stages = [
    [0, el('title').textContent, el('copy').textContent],
    [8.2, 'Tutucu genleşiyor', 'İndüksiyon bobini tutucunun uç kısmını ısıtır. Metal genleştikçe iç çap büyür ve kesici sapının girebileceği kadar boşluk oluşur.'],
    [13.4, 'Kesici sapı yerleşiyor', 'Parmak frezenin sapı genişleyen deliğe girer. Bu aşamada sap ile tutucunun iç yüzeyi arasında hâlâ boşluk vardır.'],
    [20, 'Sıkı geçme oluşuyor', 'Tutucu soğudukça delik daralır. İç yüzey sapa değdikten sonra büzülme devam eder ve temas basıncı oluşur. Yüzeyler arasındaki sürtünme dönme momentini kesiciye aktarır.']
  ]
  const play = el('play'), slider = el('time'), state = el('state'), speed = el('speed')
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let time = 0, rate = 1, last = -1, frame, previous, running = false, visible = false
  function ramp(start, end) {
    const u = Math.min(1, Math.max(0, (time - start) / (end - start)))
    return u * u * (3 - 2 * u)
  }
  function draw() {
    const phase = time < 3 ? 0 : time < 9 ? 1 : time < 14 ? 2 : 3
    const heat = ramp(3.8, 8.2) * (1 - ramp(14, 18.7))
    // Schematic radii in drawing units. The seated tool prevents further free contraction.
    const freeBore = 25 + 17 * heat
    const bore = phase < 2 ? freeBore : Math.max(30, freeBore)
    const fit = phase < 3 ? 0 : Math.max(0, (30 - freeBore) / 5)
    const toolX = 525 - 285 * ramp(9, 13.4)
    const outline = 'M48 -59L144 -85V-119H177L184 -107L191 -119H216V-84L426 ' +
      (-58 - 8 * heat) + 'L435 ' + (-51 - 8 * heat) + 'V' + (-bore - 5) +
      'L430 ' + (-bore) + 'H228V-42H48Z'
    for (const id of ['part', 'thermal', 'lines']) el(id).setAttribute('d', outline)
    el('thermal').setAttribute('opacity', heat)
    el('contact').setAttribute('opacity', Math.sqrt(fit))
    const coil = ramp(3, 3.8) * (1 - ramp(8.3, 9))
    el('coils').setAttribute('opacity', Math.min(1, 3 * coil))
    el('coils').setAttribute('transform', 'translate(' + 230 * (1 - coil) + ' 0)')
    el('coil-label').setAttribute('opacity', coil)
    el('tool').setAttribute('transform', 'translate(' + toolX + ' 0)')
    state.classList.toggle('sf-tight', fit > 0)
    state.textContent = fit > 0 ? 'Temas basıncı' : phase === 3 ? 'Boşluk azalıyor' :
      freeBore > 30 ? 'İç çap > sap çapı' : phase === 1 ? 'Isıl genleşme' : 'İç çap < sap çapı'
    slider.value = time
    if (last !== phase) {
      last = phase
      const name = tabs[phase].textContent
      el('stage').textContent = name + ' · ' + (phase + 1) + '/4'
      el('title').textContent = stages[phase][1]
      el('copy').textContent = stages[phase][2]
      tabs.forEach((b, i) => b.setAttribute('aria-pressed', String(i === phase)))
    }
    slider.setAttribute('aria-valuetext', tabs[phase].textContent + ', ' + Math.round(time * 5) + '%')
    play.textContent = running ? 'Duraklat' : time >= 20 ? 'Tekrarla' : 'Oynat'
  }
  function tick(ts) {
    if (!running) return
    if (previous) time = Math.min(20, time + Math.min(.1, (ts - previous) / 1000) * rate)
    previous = ts
    if (time >= 20) running = false
    draw()
    if (running) frame = requestAnimationFrame(tick)
  }
  function seek(value) {
    cancelAnimationFrame(frame)
    running = false
    time = value
    draw()
  }
  function start() {
    if (!visible || running || document.hidden) return
    if (time >= 20) time = 0
    running = true
    previous = 0
    draw()
    frame = requestAnimationFrame(tick)
  }
  function setRate(value) {
    rate = value
    speed.textContent = String(rate).replace('.', ',') + '×'
    speed.setAttribute('aria-label', 'Oynatma hızını değiştir, geçerli hız ' + speed.textContent)
  }
  play.onclick = () => running ? seek(time) : start()
  slider.oninput = () => seek(Number(slider.value))
  el('reset').onclick = () => seek(0)
  speed.onclick = () => setRate(rate === 1 ? 2 : rate === 2 ? .5 : 1)
  tabs.forEach((b, i) => { b.onclick = () => seek(stages[i][0]) })
  document.addEventListener('visibilitychange', () => { if (document.hidden && running) seek(time) })
  motion.addEventListener?.('change', () => { if (motion.matches && running) seek(time) })
  window.shrinkDemo = {
    view(open) {
      visible = !!open
      seek(0)
      setRate(1)
      if (visible && !motion.matches) start()
    }
  }
  window.shrinkDemo.view(false)
})()


// Takımhane
;(() => {
  const el = id => document.getElementById(id)
  const list = s => Array.from(document.querySelectorAll(s))
  const pressed = (btn, value) => btn.setAttribute('aria-pressed',String(value))
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const tabs = list('[data-bench]')
  const slots = list('.rack-slot')
  const diameters = [6,8,10]
  let order = 1, tool = -1, taken = false

  function bench(key) {
    tabs.forEach(btn => {
      const active = key === btn.dataset.bench
      pressed(btn,active)
      el(btn.getAttribute('aria-controls')).hidden = !active
    })
    window.shrinkDemo.view(key === 'assembly')
  }
  tabs.forEach(btn => btn.onclick = () => {
    if (btn.getAttribute('aria-pressed') !== 'true') bench(btn.dataset.bench)
  })

  function drawRack(message) {
    el('work-order').textContent = 'Ø' + diameters[order] + ' mm parmak freze'
    slots.forEach((btn,i) => {
      btn.classList.toggle('taken',taken && tool === i)
      btn.disabled = taken
      pressed(btn,tool === i)
    })
    el('rack-issue').textContent = taken ? 'Rafa iade et' : 'Takımı al'
    el('rack-issue').disabled = tool !== order
    el('rack-next').disabled = taken
    el('rack-msg').textContent = message || 'İş emrindeki çapla eşleşen takımı raftan seç.'
  }
  slots.forEach((btn,i) => btn.onclick = () => {
    tool = i
    drawRack(i === order ? 'A0' + (i+1) + ' uygun. Kesici ve tutucuyu birlikte alabilirsin.' :
      'Bu takım Ø' + diameters[i] + ' mm. İş emri için Ø' + diameters[order] + ' mm gerekiyor.')
  })
  el('rack-issue').onclick = () => {
    if (tool !== order) return
    taken = !taken
    const address = 'A0' + (tool + 1)
    if (!taken) tool = -1
    drawRack(taken ? 'Montajlı takım kullanımda. İş bitince takımı sökmeden ' + address + ' yuvasına geri koy.' :
      'Takım ' + address + ' yuvasında. Bir sonraki iş için montajı hazır.')
    if (!taken) slots[order].focus({preventScroll:true})
  }
  el('rack-next').onclick = () => {
    order = (order + 1) % slots.length
    tool = -1
    drawRack()
  }

  const vm = el('vm')
  const cards = list('#vm-cards input')
  const codes = ['T-12','T-24','F-08']
  const options = list('.vm-choice')
  const inserts = options.map(btn => btn.querySelector('strong').textContent)
  const shapes = ['M261 403h20l14 16h-20Z','M268 401h20v20h-20Z','M278 399l14 21h-28Z']
  const cells = list('#vm-empty rect')
  const history = document.querySelector('.wk-history')
  const next = el('vm-next')
  const back = el('vm-back')
  const limit = 2
  let timer, card, pick, stock, used
  function draw(mode,message,screen) {
    const login = mode === 'idle' || mode === 'reading'
    const busy = mode === 'reading' || mode === 'issuing'
    const ready = mode === 'choose'
    vm.dataset.mode = mode
    el('vm-screen').textContent = screen
    el('vm-id-code').textContent = codes[card]
    el('vm-heading').textContent = login ? 'Personel kartı' : ready ? 'Uç seçimi' : 'Teslim haznesi'
    el('vm-login').hidden = !login
    el('vm-cards').disabled = busy
    el('vm-options').hidden = login
    el('vm-account').textContent = codes[card] + ' · Kalan hak ' + (limit-used[card]) + ' / ' + limit
    el('vm-notice').textContent = message
    next.disabled = busy || (ready && pick < 0)
    next.textContent = {idle:'Kartı okut',reading:'Kart okunuyor…',choose:'Ucu iste',issuing:'Uç hazırlanıyor…',collect:'Hazneden al'}[mode]
    back.hidden = !ready
    cells.forEach((cell,i) => cell.setAttribute('opacity',i % 3 >= stock[Math.floor(i/3)] ? '1' : '0'))
    options.forEach((btn,i) => {
      btn.disabled = !ready || !stock[i]
      pressed(btn, pick === i)
      btn.querySelector('.qty').textContent = stock[i] ? stock[i] + ' adet' : 'Tükendi'
    })
    el('vm-shelf').setAttribute('opacity', pick < 0 ? '0' : '1')
    if (pick >= 0) {
      el('vm-shelf').setAttribute('y',108 + 81*pick)
      el('vm-pack-shape').setAttribute('d',shapes[pick])
    }
  }
  function idle(message,screen) {
    clearTimeout(timer)
    pick = -1
    draw('idle',message || 'Bir kart seç ve otomatın okuyucusuna yaklaştır.',screen || 'KART')
  }
  function reset() {
    stock = [3,1,2]
    used = [0,0,0]
    card = 0
    cards[0].checked = true
    el('vm-log').replaceChildren()
    history.open = false
    history.hidden = true
    idle()
  }
  el('vm-reset').onclick = reset
  cards.forEach((btn,i) => btn.onchange = () => {
    card = i
    idle()
  })
  back.onclick = () => {
    idle()
    cards[card].focus({preventScroll:true})
  }
  options.forEach((btn,i) => btn.onclick = () => {
    if (vm.dataset.mode !== 'choose' || !stock[i]) return
    pick = i
    draw('choose',inserts[i] + ' seçildi. Bir adet uç isteyebilirsin.',inserts[i])
  })
  next.onclick = () => {
    switch (vm.dataset.mode) {
      case 'idle':
        draw('reading','Kart yetkisi ve vardiya limiti kontrol ediliyor.','OKU')
        timer = setTimeout(() => {
          if (card === 2) return idle('Bu kart freze bölümüne ait. Uç almak için bir torna kartı seç.','YETKİ')
          if (used[0] >= limit && used[1] >= limit) return idle('İki kartın da limiti doldu. Yeni vardiya için sıfırla.','LİMİT')
          if (used[card] >= limit) return idle('Bu kartın vardiya limiti doldu. Başka bir torna kartı seç.','LİMİT')
          draw('choose','Kart onaylandı. Raftaki torna uçlarından birini seç.','HAZIR')
          options.find(btn => !btn.disabled)?.focus({preventScroll:true})
        },reduced.matches ? 0 : 1100)
        break
      case 'choose':
        if (pick < 0 || !stock[pick] || used[card] >= limit) return
        draw('issuing',inserts[pick] + ' teslim haznesine iniyor.','TESLİM')
        timer = setTimeout(() => {
          draw('collect','Uç hazır. Teslimi tamamlamak için paketi hazneden al.','AL')
          next.focus({preventScroll:true})
        },reduced.matches ? 0 : 850)
        break
      case 'collect': {
        stock[pick]--
        used[card]++
        const li = document.createElement('li')
        li.textContent = codes[card] + ' · ' + inserts[pick] + ' · 1 adet'
        el('vm-log').append(li)
        el('vm-total').textContent = el('vm-log').childElementCount
        history.hidden = false
        const note = used[0] >= limit && used[1] >= limit ? 'Yeni vardiya için sıfırla.' : used[card] === limit ? 'Bu kartın vardiya limiti doldu.' : 'Kartta bir uç hakkı kaldı.'
        idle(inserts[pick] + ' teslim edildi. ' + note,'TAMAM')
        break
      }
    }
  }
  reset()
  const inputs = ['vm-trips','vm-before','vm-after'].map(el)
  const bars = list('.wk-track i')
  const fmt = n => n.toLocaleString('tr-TR') + ' dk'
  function compute() {
    const [trips,before,after] = inputs.map(input => input.valueAsNumber)
    inputs.forEach((input,i) => {
      const text = i === 0 ? trips + ' kez' : fmt(input.valueAsNumber)
      document.querySelector('output[for="' + input.id + '"]').value = text
      input.setAttribute('aria-valuetext',text)
    })
    const delta = trips * (before - after)
    el('vm-delta').textContent = fmt(Math.abs(delta))
    el('vm-outcome').textContent = delta > 0 ? 'zaman kazancı' : delta < 0 ? 'ek süre' : 'süre farkı yok'
    el('vm-a').textContent = fmt(trips * before)
    el('vm-b').textContent = fmt(trips * after)
    bars.forEach((bar,i) => bar.style.width = (trips ? (i ? after : before) / Math.max(before,after) * 100 : 0) + '%')
  }
  inputs.forEach(input => input.oninput = compute)
  compute()
  window.workshop = {open(key) {
    if (key === 'shrink-fit') {
      tool = -1
      taken = false
      order = 1
      drawRack()
      bench('assembly')
    } else window.shrinkDemo.view(false)
    if (key !== 'otomat') idle()
  }}
})()


// Mekanik tahrik
;(() => {
  const one = s => document.querySelector(s)
  const many = s => Array.from(document.querySelectorAll(s))
  const mark = (button,y) => button.setAttribute('aria-pressed',String(y))
  const movie = one('#red-movie'), host = one('#red-model')
  const tabs = many('[data-red]'), stops = many('[data-drive]'), views = many('[data-still]')
  let frame
  function detach() {
    if (frame) {
      frame.remove()
      frame = null
    }
  }
  function switchView(key) {
    movie.pause()
    tabs.forEach(btn => {
      const yes = btn.dataset.red === key
      mark(btn,yes)
      document.getElementById(btn.getAttribute('aria-controls')).hidden = !yes
    })
    if (key !== 'model') detach()
    else if (!frame) {
      frame = document.createElement('iframe')
      frame.title = 'Etkileşimli 3B redüktör ve tahrik sistemi'
      frame.src = 'montaj/index.html'
      host.replaceChildren(frame)
    }
  }
  window.addEventListener('message',e => {
    if (!frame || e.source !== frame.contentWindow || !Number.isFinite(e.data?.montajHeight)) return
    frame.style.height = Math.min(1680,Math.max(350,e.data.montajHeight)) + 'px'
  })
  tabs.forEach(btn => btn.onclick = () => {
    if (btn.getAttribute('aria-pressed') !== 'true') switchView(btn.dataset.red)
  })
  function point() {
    const t = stops.filter(b => Number(b.dataset.drive) <= movie.currentTime+.04).at(-1)
    stops.forEach(btn => mark(btn,t===btn))
  }
  for (const event of ['timeupdate','seeked','play']) movie.addEventListener(event,point)
  stops.forEach(btn => btn.onclick = () => {
    movie.currentTime = Number(btn.dataset.drive)
    movie.play().catch(()=>movie.focus())
    point()
    if (movie.getBoundingClientRect().top<60) movie.scrollIntoView({block:'center',behavior:'instant'})
  })
  views.forEach((btn,i) => btn.onclick = () => {
    views.forEach(other=>mark(other,other===btn))
    const a = one('#red-gallery .zoom')
    const label = btn.getAttribute('aria-label')
    a.href = a.querySelector('img').src = btn.querySelector('img').src
    a.querySelector('img').alt = one('#red-gallery figcaption span').textContent = label
    one('#red-gallery figcaption b').textContent = (i+1)+' / '+views.length
  })
  window.driveViewer = {open(key) {
    if (key==='reduktor') switchView('film')
    else {
      detach()
      movie.pause()
    }
  }}
})()

