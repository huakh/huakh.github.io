// Generate two plain HTML documents so navigation and text work without JavaScript.
import { mkdirSync, writeFileSync } from 'node:fs'
import { profile as p, papers, projects, news, education } from './content.mjs'

const icons = {
  globe: '<circle cx="12" cy="12" r="9.4"/><ellipse cx="12" cy="12" rx="4.1" ry="9.4"/><path d="M2.6 12h18.8"/>',
  moon: '<path d="M20.8 14.2A9.1 9.1 0 0 1 9.8 3.1a9.15 9.15 0 1 0 11 11.1Z"/>',
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19"/>',
  map: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.6"/>',
  email: '<rect x="2" y="4.5" width="20" height="15" rx="2.4"/><path d="m3.2 6 8.8 6.8L20.8 6"/>',
  copy: '<rect x="8.5" y="8.5" width="12.5" height="13" rx="2.2"/><path d="M15.5 5V4a1.8 1.8 0 0 0-1.8-1.8H4A1.8 1.8 0 0 0 2.2 4v9.5a2 2 0 0 0 2 2H5"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 .85C5.75.85.7 5.9.7 12.15c0 4.98 3.23 9.21 7.72 10.69.57.11.77-.25.77-.54v-2.13c-3.14.68-3.8-1.33-3.8-1.33-.51-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.73 1.16 1.73 1.16 1.02 1.73 2.66 1.23 3.31.94.1-.73.39-1.23.72-1.52-2.51-.29-5.15-1.26-5.15-5.59 0-1.23.44-2.24 1.16-3.03-.11-.29-.5-1.44.11-2.99 0 0 .95-.31 3.11 1.16A10.6 10.6 0 0 1 12 6.24c.96 0 1.92.13 2.82.38 2.15-1.47 3.1-1.16 3.1-1.16.62 1.55.23 2.7.12 2.99.72.79 1.16 1.8 1.16 3.03 0 4.34-2.65 5.3-5.17 5.58.41.35.77 1.04.77 2.09v3.15c0 .3.21.66.78.54a11.3 11.3 0 0 0 7.72-10.69C23.3 5.9 18.25.85 12 .85Z"/>',
  file: '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5z"/><path d="M14 2v6h6M8 12h8m-8 4h6"/>',
  check: '<path d="M3 13l6 6L21 5"/>',
  radar: '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.6"/><path d="M12 12 21 3"/><circle cx="12" cy="12" r="1.1"/>',
  network: '<circle cx="5" cy="6" r="2.4"/><circle cx="19" cy="5" r="2.4"/><circle cx="7" cy="19" r="2.4"/><circle cx="18" cy="16" r="2.4"/><path d="m5.5 8.6 1.1 8M9 17.5l8-10.6M7 7.8l9 6.9m-6.6 3.7 6-1.6"/>',
  cap: '<path d="m2 9 10-5 10 5-10 5L2 9ZM6 11v6c3 3 9 3 12 0v-6m4-2v7"/>',
  book: '<path d="M12 6C9 4 5 4 2 4.8v14C5 18 9 18 12 20c3-2 7-2 10-1.2v-14C19 4 15 4 12 6Zm0 0v14"/>',
  code: '<path d="m7 7-5 5 5 5M17 7l5 5-5 5M14 4l-4 16"/>',
  news: '<path d="M3 10v5l4 .5 12 4v-15l-12 5L3 10Zm4 5.5 1.8 5.1h3l-1.4-4M7 9.5v6m15-6V14"/>',
  user: '<circle cx="12" cy="7.4" r="4"/><path d="M4 21v-1c0-3.8 3.8-6 8-6s8 2.2 8 6v1"/>'
}
const icon = key => `<svg class="icon ${key}" viewBox="0 0 24 24" aria-hidden="true">${icons[key]}</svg>`
const escapeText = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const locales = ['zh-CN', 'en']
const files = ['zh/index.html', 'index.html']
const urls = ['https://huakh.github.io/zh/', 'https://huakh.github.io/']
mkdirSync(new URL('docs/zh/', import.meta.url), { recursive: true })

for (const [i, lang] of locales.entries()) {
  const base = i ? '' : '../'
  const t = pair => pair[i]
  const l = (cn, en) => t([cn,en])
  const github = 'https://github.com/' + p.github
  const sections = {
    about: l('关于我','About'),
    news: l('动态','News'),
    research: l('研究','Research'),
    projects: l('项目','Projects'),
    education: l('教育经历','Education')
  }
  const heading = (id, symbol, name=sections[id]) => `<h2 id="${id}-title">${icon(symbol)}${name}</h2>`
  const month = ym => i ? new Date(ym+'-01T00:00Z').toLocaleDateString('en-US', {month:'short',year:'numeric',timeZone:'UTC'}) : ym.replace('-','.')
  const html = `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${t(p.name)} · ${l('个人主页','Academic Homepage')}</title>
  <meta name="description" content="${t(p.description)}">
  <meta name="color-scheme" content="light dark">
  <link rel="canonical" href="${urls[i]}">
  <link rel="alternate" hreflang="en" href="${urls[1]}">
  <link rel="alternate" hreflang="zh-CN" href="${urls[0]}">
  <link rel="alternate" hreflang="x-default" href="${urls[1]}">
  <meta property="og:type" content="profile">
  <meta property="og:url" content="${urls[i]}">
  <meta property="og:title" content="${t(p.name)} · ${l('吉林大学','Jilin University')}">
  <meta property="og:description" content="${t(p.description)}">
  <meta property="og:image" content="${urls[1]}${p.portrait}">
  <link rel="icon" href="${base}assets/mark.svg" type="image/svg+xml">
  <script>try{if(localStorage.getItem('kh-theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}</script>
  <link rel="stylesheet" href="${base}assets/site.css">
  <link rel="stylesheet" href="${base}assets/print.css" media="print">
  <script src="${base}assets/site.js" defer></script>
</head>
<body id="top">
<a class="skip" href="#about">${l('跳到正文','Skip to content')}</a>
<header class="masthead">
  <div class="shell bar">
    <a class="brand" href="#top"><img src="${base}assets/mark.svg" width="34" height="34" alt="">${p.name[1]}</a>
    <nav aria-label="${l('主导航','Main navigation')}">
      ${Object.entries(sections).map(([id,s])=>`<a href="#${id}"${id==='about'?' aria-current="location"':''}>${s}</a>`).join('\n      ')}
    </nav>
    <div class="controls">
      <a class="language" href="${i ? 'zh/' : '../'}" hreflang="${locales[1-i]}" lang="${locales[1-i]}">${icon('globe')}${l('English','中文')}</a>
      <button class="theme" aria-label="${l('深色模式','Dark mode')}" aria-pressed="false" hidden>${icon('moon')}${icon('sun')}</button>
    </div>
  </div>
</header>
<div class="shell layout">
  <aside class="profile" aria-label="${l('个人资料','Profile')}">
    <img class="portrait" src="${base}${p.portrait}" width="180" height="180" alt="${t(p.name)}">
    <div class="identity">
      <h1>${t(p.name)}</h1>
      <div class="other-name" lang="${locales[1-i]}">${p.name[1-i]}</div>
      <div class="role">${t(p.role)}</div>
      <a class="school" href="${t(p.schoolUrl)}">${t(p.school)}${i?'<span class="print-only">, </span><br>Jilin University':''}</a>
      <div class="location">${icon('map')}${t(p.location)}</div>
    </div>
    <div class="contacts">
      <div class="address">
        <a href="mailto:${p.email}">${icon('email')}<span>${p.email}</span></a>
        <button class="copy-email" aria-label="${l('复制邮箱','Copy email address')}" title="${l('复制邮箱','Copy email address')}" hidden>${icon('copy')}${icon('check')}</button>
        <span role="status" class="copy-status"></span>
      </div>
      <a href="${github}">${icon('github')}GitHub<span class="print-only">${github}</span></a>
      <a class="cv" href="${base}assets/${l('cv-zh','cv-en')}.pdf" target="_blank" rel="noopener">${icon('file')}<span class="cv-long">${l('个人简历','Curriculum Vitae')}</span><span class="cv-short">${l('简历','CV')}</span><small>PDF</small></a>
    </div>
  </aside>
  <main>
    <section id="about" aria-labelledby="about-title">
      <div class="bio">
        ${heading('about','user',l('关于我','About Me'))}
        ${p.about.map(para=>`<p>${t(para)}</p>`).join('\n        ')}
      </div>
      <img class="scene" src="${base}assets/boulevard.webp" width="804" height="521" alt="">
    </section>
    <section id="news" aria-labelledby="news-title">
      ${heading('news','news',l('近期动态','News'))}
      <ul class="timeline">
        ${news.map(([date,item])=>`<li><time datetime="${date}">${month(date)}</time><span>${t(item)}</span></li>`).join('\n        ')}
      </ul>
    </section>
    <section id="research" aria-labelledby="research-title">
      ${heading('research','book',l('研究工作','Research'))}
      <ul class="papers" lang="en">
        ${papers.map(title=>`<li>${icon('file')}<span>${escapeText(title)}</span></li>`).join('\n        ')}
      </ul>
    </section>
    <section id="projects" aria-labelledby="projects-title">
      ${heading('projects','code',l('开源项目','Open Source'))}
      ${projects.map(item=>`<article class="project">
        <div class="symbol">${icon(item.icon)}</div>
        <div>
          <h3><a href="${github}/${item.repo}">${item.name}</a></h3>
          <p>${t(item.text)}</p>
        </div>
      </article>`).join('\n      ')}
    </section>
    <section id="education" aria-labelledby="education-title">
      ${heading('education','cap')}
      ${education.map(row=>`<div class="education-row">
        <div><h3>${t(p.university)}</h3><p>${l('人工智能学院',t(p.school))} · ${t(row.degree)}</p></div>
        <span>${t(row.dates)}</span>
      </div>`).join('\n      ')}
    </section>
  </main>
</div>
<footer class="shell"><span>© ${new Date().getFullYear()} ${p.name[1]}</span><a href="#top">${l('返回顶部','Back to top')}</a></footer>
</body>
</html>
`
  writeFileSync(new URL('docs/'+files[i],import.meta.url),html)
}
