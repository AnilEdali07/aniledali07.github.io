'use strict'
const $ = (s, scope = document) => scope.querySelector(s)
const all = (s, scope = document) => [...scope.querySelectorAll(s)]
const menu = $('#menu')
const menuToggle = $('.menu')
function setMenu(open) {
  menu.classList.toggle('open', open)
  menuToggle.setAttribute('aria-expanded', String(open))
}
menuToggle.onclick = () => setMenu(!menu.classList.contains('open'))
document.addEventListener('click', e => {
  if (!menuToggle.contains(e.target)) setMenu(false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false)
    menuToggle.focus()
  }
})
const anchors = all('a', menu)
function setActive() {
  const bottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 4
  const selected = bottom ? anchors.at(-1) : anchors.filter(a => $(a.hash).getBoundingClientRect().top < innerHeight * .34).at(-1) || anchors[0]
  anchors.forEach(a => {
    if (a === selected) a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  })
}
addEventListener('scroll',setActive,{passive:true})
addEventListener('resize',setActive)
setActive()

// Load the counter only on the published portfolio. Never send arbitrary URL fragments.
const opt = $('#optout')
let disabled = false
try { disabled = localStorage.getItem('kae:optout') === '1' } catch {}
const pending = []
const production = location.hostname === 'aniledali07.github.io'
const counterButton = () => { opt.textContent = disabled ? 'Bu tarayıcıda ölçüme izin ver' : 'Bu tarayıcıda ölçümü durdur' }
counterButton()
function record(data) {
  if (!production || disabled) return
  if (window.goatcounter?.count) window.goatcounter.count(data)
  else pending.push(data)
}
function activate() {
  if (disabled || !production || $('#gc')) return
  window.goatcounter = {no_onload:true}
  const s = document.createElement('script')
  s.id = 'gc'
  s.async = true
  s.dataset.goatcounter = 'https://aniledali07.goatcounter.com/count'
  s.src = 'https://gc.zgo.at/count.js'
  s.onload = () => {
    if (!window.goatcounter?.count) return
    pending.splice(0).forEach(record)
  }
  document.head.appendChild(s)
}
activate()
record({path:'/',title:'Kemal Anıl Edalı — Portföy'})
opt.onclick = () => {
  disabled = !disabled
  try { localStorage.setItem('kae:optout', disabled ? '1' : '0') } catch {}
  if (disabled) pending.length = 0
  else activate()
  counterButton()
}

const filters = all('[data-filter]')
const cards = all('[data-set]')
filters.forEach(btn => btn.onclick = () => {
  filters.forEach(el => el.setAttribute('aria-pressed',String(el === btn)))
  cards.forEach(el => { el.hidden = btn.dataset.filter !== 'all' && !el.dataset.set.split(' ').includes(btn.dataset.filter) })
  $('#count').textContent = cards.filter(c => !c.hidden).length + ' proje gösteriliyor.'
  setActive()
})

const project = $('#project')
const viewer = $('#viewer')
const full = $('img', viewer)
const film = $('.flight-player video')
const panels = all('[data-project]')
const lookup = new Map(panels.map(p => ['#'+p.dataset.project,p]))
const originalTitle = document.title
let active
let copyTimer
const copy = $('#copy')
function resetCopy() {
  clearTimeout(copyTimer)
  $('span',copy).textContent = 'Bağlantıyı kopyala'
}
copy.onclick = async () => {
  resetCopy()
  try {
    await navigator.clipboard.writeText(location.href)
    $('span',copy).textContent = 'Kopyalandı'
    copyTimer = setTimeout(resetCopy,2200)
  } catch {
    window.prompt('Proje bağlantısı',location.href)
  }
}
function route() {
  const article = lookup.get(location.hash)
  if (article === active) return
  if (viewer.open) viewer.close()
  resetCopy()
  if (active) {
    film.pause()
    active.hidden = true
  }
  window.dmhtController?.view(article?.dataset.project === "dmht")
  window.workshop?.open(article?.dataset.project)
  window.driveViewer?.open(article?.dataset.project)
  active = article
  if (!article) {
    project.close()
    document.title = originalTitle
    return
  }
  const title = $('h2',article)
  article.hidden = false
  project.setAttribute('aria-labelledby',title.id)
  document.title = title.textContent + ' — Kemal Anıl Edalı'
  if (!project.open) project.showModal()
  project.scrollTop = 0
  title.focus({preventScroll:true})
  record({event:true,path:'proje-'+article.dataset.project,title:title.textContent,referrer:''})
}
function closeProject() {
  if (history.state?.detail) history.back()
  else {
    history.replaceState(null,'','#projeler')
    route()
    $('#projeler').scrollIntoView()
  }
}
document.addEventListener('click',e => {
  const a = e.target.closest('a')
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 || !lookup.has(a.hash) || a.origin !== location.origin) return
  e.preventDefault()
  if (project.open) history.replaceState(history.state,'',a.hash)
  else history.pushState({detail:true},'',a.hash)
  route()
  if (a.hasAttribute('data-watch')) {
    if (film.ended) film.currentTime = 0
    film.play().catch(() => film.focus())
    film.scrollIntoView({block:'center',behavior:'instant'})
  }
})
addEventListener('popstate',route)
addEventListener('hashchange',route)
$('#close').onclick = closeProject
project.oncancel = e => { e.preventDefault(); closeProject() }
project.addEventListener('click',e => {
  if (e.target !== project) return
  const b = project.getBoundingClientRect()
  if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) closeProject()
})

all('a.zoom').forEach(a => a.onclick = e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  e.preventDefault()
  full.src = a.href
  full.alt = $('img',a).alt
  full.classList.remove('zoomed')
  viewer.showModal()
})
function resizeImg() {
  full.classList.toggle('zoomed')
  const pane = full.parentElement
  pane.scrollLeft = (pane.scrollWidth - pane.clientWidth) / 2
  pane.scrollTop = (pane.scrollHeight - pane.clientHeight) / 2
}
full.onclick = resizeImg
$('.resize').onclick = resizeImg
$('#exit').onclick = () => viewer.close()
viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close() })

const stages = all('[data-cam]')
stages.forEach(b => b.onclick = () => {
  stages.forEach(el => {
    el.setAttribute('aria-pressed',String(b===el))
    document.getElementById(el.getAttribute('aria-controls')).hidden = b !== el
  })
})
const chapterButtons = all('[data-seek]')
let playing = -1
function chapter() {
  const t = +chapterButtons.filter(b => +b.dataset.seek <= film.currentTime + .04).at(-1)?.dataset.seek || 0
  if (t === playing) return
  playing = t
  chapterButtons.forEach(b => b.setAttribute('aria-pressed',String(+b.dataset.seek === t)))
  all('[data-info]').forEach(p => { p.hidden = +p.dataset.info !== t })
}
film.addEventListener('timeupdate',chapter)
film.addEventListener('seeked',chapter)
chapterButtons.forEach(b => b.onclick = () => {
  film.currentTime = +b.dataset.seek
  film.play().catch(() => film.focus())
  chapter()
  if (film.getBoundingClientRect().top < 60) film.scrollIntoView({block:'center'})
})
route()


