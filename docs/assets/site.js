const root = document.documentElement
const zh = root.lang === 'zh-CN'
const theme = document.querySelector('.theme')
theme.hidden = false
theme.setAttribute('aria-pressed',String(root.dataset.theme === 'dark'))
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'))
  try { localStorage.setItem('kh-theme',root.dataset.theme) } catch {}
})

const copy = document.querySelector('.copy-email')
if (navigator.clipboard?.writeText) {
  const status = document.querySelector('.copy-status')
  const address = document.querySelector('.email-address')
  let timer
  copy.hidden = false
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address.textContent)
      copy.classList.add('done')
      status.textContent = zh ? '已复制邮箱' : 'Email copied'
    } catch {
      window.getSelection().selectAllChildren(address)
      status.textContent = zh ? '请手动复制已选中的邮箱' : 'Copy the selected address'
    }
    clearTimeout(timer)
    timer = setTimeout(() => {
      copy.classList.remove('done')
      status.textContent = ''
    }, 2300)
  })
}

const menu = [...document.querySelectorAll('nav a:not([href="#top"])')]
const sections = menu.map(link => document.querySelector(link.hash))
const header = document.querySelector('.masthead')
const language = document.querySelector('.language')
if (location.protocol === 'file:') language.href += 'index.html'
let last
function syncNavigation() {
  const offset = header.offsetHeight + 56
  const atEnd = innerHeight + scrollY >= root.scrollHeight - 2
  const target = document.getElementById(location.hash.slice(1))
  // When several short sections share the last screen, keep the clicked target active.
  let position = 0
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= offset) position = i
  })
  if (atEnd && scrollY > 0) position = target?.closest('section') && target.getBoundingClientRect().top >= offset - 65
    ? sections.indexOf(target.closest('section')) : sections.length - 1
  const index = Math.max(position, 0)
  language.hash = scrollY < 10 ? '' : sections[index].id
  if (last === index) return
  for (const link of menu) link.removeAttribute('aria-current')
  menu[index].setAttribute('aria-current','location')
  last = index
}
function updateHeader() {
  root.style.setProperty('--header', header.offsetHeight + 'px')
  syncNavigation()
}
new ResizeObserver(updateHeader).observe(header)
for (const event of ['scroll','resize','hashchange','pageshow']) {
  window.addEventListener(event, syncNavigation, {passive: true})
}
syncNavigation()

// Real links keep the diagrams accessible offline and without JavaScript.
const viewer = document.querySelector('.viewer')
if (viewer?.showModal) {
  const caption = viewer.querySelector('p')
  const area = viewer.querySelector('.figure-scroll')
  const zoom = viewer.querySelector('.zoom')
  const image = new Image()
  image.alt = ''
  function setZoom(actualSize) {
    area.classList.toggle('actual-size', actualSize)
    zoom.setAttribute('aria-pressed', String(actualSize))
    area.scrollTo(0, 0)
  }
  zoom.addEventListener('click', () => setZoom(!area.classList.contains('actual-size')))
  for (const link of document.querySelectorAll('.figure')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      image.src = link.href
      caption.textContent = link.querySelector('img').alt
      area.append(image)
      viewer.showModal()
      setZoom(false)
    })
  }
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close()
  })
}
