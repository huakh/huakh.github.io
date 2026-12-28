// Generate two plain HTML documents so navigation and text work without JavaScript.
import { mkdirSync, writeFileSync } from 'node:fs'
import { profile as p, papers, projects, news, education } from './content.mjs'

const icons = {
  globe: '<circle cx="12" cy="12" r="9.4"/><ellipse cx="12" cy="12" rx="4.1" ry="9.4"/><path d="M2.6 12h18.8"/>',
  moon: '<path d="M20.8 14.2A9.1 9.1 0 0 1 9.8 3.1a9.15 9.15 0 1 0 11 11.1Z"/>',
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19"/>',
  map: '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M12 1a8.3 8.3 0 0 0-8.3 8.3c0 4.8 8.3 14 8.3 14s8.3-9.2 8.3-14A8.3 8.3 0 0 0 12 1zm0 5.1a3.2 3.2 0 1 1 0 6.4 3.2 3.2 0 1 1 0-6.4"/>',
  email: '<rect x="1.3" y="4" width="21.4" height="16" rx="3" fill="currentColor" stroke="none"/><path d="m2 6.5 8.5 6.2a2.6 2.6 0 0 0 3 0L22 6.5" stroke="var(--button-bg)" stroke-width="1.6"/>',
  copy: '<rect x="8.5" y="8.5" width="12.5" height="13" rx="2.2"/><path d="M15.5 5V4a1.8 1.8 0 0 0-1.8-1.8H4A1.8 1.8 0 0 0 2.2 4v9.5a2 2 0 0 0 2 2H5"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 .85C5.75.85.7 5.9.7 12.15c0 4.98 3.23 9.21 7.72 10.69.57.11.77-.25.77-.54v-2.13c-3.14.68-3.8-1.33-3.8-1.33-.51-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.73 1.16 1.73 1.16 1.02 1.73 2.66 1.23 3.31.94.1-.73.39-1.23.72-1.52-2.51-.29-5.15-1.26-5.15-5.59 0-1.23.44-2.24 1.16-3.03-.11-.29-.5-1.44.11-2.99 0 0 .95-.31 3.11 1.16A10.6 10.6 0 0 1 12 6.24c.96 0 1.92.13 2.82.38 2.15-1.47 3.1-1.16 3.1-1.16.62 1.55.23 2.7.12 2.99.72.79 1.16 1.8 1.16 3.03 0 4.34-2.65 5.3-5.17 5.58.41.35.77 1.04.77 2.09v3.15c0 .3.21.66.78.54a11.3 11.3 0 0 0 7.72-10.69C23.3 5.9 18.25.85 12 .85Z"/>',
  file: '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5z"/><path d="M14 2v6h6M8 12h8m-8 4h6"/>',
  check: '<path d="M3 13l6 6L21 5"/>',
  book: '<path d="M12 6C9 4 5 4 2 4.8v14C5 18 9 18 12 20c3-2 7-2 10-1.2v-14C19 4 15 4 12 6Zm0 0v14"/>',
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
    about: l('关于我','About Me'),
    news: l('动态','News'),
    projects: l('开源项目','Projects'),
    research: l('研究工作','Research'),
    education: l('教育经历','Education')
  }
  const heading = (id, emoji, name=sections[id]) => `<h2 id="${id}-title"><span aria-hidden="true">${emoji}</span>${name}</h2>`
  const cvLabel = l('中文简历（PDF）','Curriculum vitae (PDF)')
  const emailLabel = l('发送邮件','Email')
  const mail = `<a href="mailto:${p.email}" class="email-address"><strong><em>${p.email}</em></strong></a>`
  const today = new Date()
  const updated = today.toLocaleDateString(lang,{year:'numeric',month:'long'})
  const html = `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${t(p.name)} (${p.name[1-i]}) · ${l('个人主页','Homepage')}</title>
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
  <link rel="stylesheet" href="${base}assets/site.css?v=2">
  <link rel="stylesheet" href="${base}assets/print.css?v=2" media="print">
  <script src="${base}assets/site.js?v=2" defer></script>
</head>
<body id="top">
<a class="skip" href="#about">${l('跳到正文','Skip to content')}</a>
<header class="masthead">
  <div class="shell bar">
    <nav aria-label="${l('主导航','Main navigation')}">
      <a href="#top">${l('主页','Homepage')}</a>
      ${Object.entries(sections).map(([id,title])=>`<a href="#${id}">${title}</a>`).join('\n      ')}
    </nav>
    <div class="controls">
      <a class="language" href="${i ? 'zh/' : '../'}" hreflang="${locales[1-i]}" lang="${locales[1-i]}">${icon('globe')}${l('English','中文')}</a>
      <button class="theme" aria-label="${l('深色模式','Dark mode')}" aria-pressed="false" hidden>${icon('moon')}${icon('sun')}</button>
    </div>
  </div>
</header>
<div class="shell layout">
  <aside class="profile" aria-label="${l('个人资料','Profile')}">
    <img class="portrait" src="${base}${p.portrait}" width="170" height="170" alt="${t(p.name)}">
    <div class="identity">
      <h1>${t(p.name)} <span lang="${locales[1-i]}">(${p.name[1-i]})</span></h1>
      <div class="role">${t(p.role)}</div>
      <a class="school" href="${t(p.universityUrl)}">${t(p.university)}</a>
      <div class="location">${icon('map')}${t(p.location)}</div>
    </div>
    <div class="contacts">
      <a href="mailto:${p.email}" title="${emailLabel}" aria-label="${emailLabel}">${icon('email')}<span class="print-only">${p.email}</span></a>
      <a href="${github}" title="GitHub" aria-label="GitHub">${icon('github')}<span class="print-only">${github}</span></a>
      <a class="cv" href="${base}assets/${l('cv-zh','cv-en')}.pdf" title="${cvLabel}" aria-label="${cvLabel}" target="_blank" rel="noopener">CV</a>
    </div>
  </aside>
  <main>
    <section id="about" class="bio" aria-label="${sections.about}">
      <h2 class="print-only">${sections.about}</h2>
      <p>${t(p.about[0])}</p>
      <p>${t(p.about[1])}<span class="contact-line"> ${l('欢迎来信','You can reach me at')} <span class="address">${mail}${l('。','.')}<button class="copy-email" aria-label="${l('复制邮箱','Copy email address')}" title="${l('复制邮箱','Copy email address')}" hidden>${icon('copy')}${icon('check')}</button><span role="status" class="copy-status"></span></span></span></p>
    </section>
    <section id="news" aria-labelledby="news-title">
      ${heading('news','🔥',l('近期动态','News'))}
      <ul class="news-list">
        ${news.map(([date,emoji,item])=>`<li><time datetime="${date}">${date.replace('-','.')}</time><span><span aria-hidden="true">${emoji}</span> ${t(item)}</span></li>`).join('\n        ')}
      </ul>
    </section>
    <section id="projects" aria-labelledby="projects-title">
      ${heading('projects','💻',l('开源项目','Open Source Projects'))}
      ${projects.map(item=>{
        const url = `${github}/${item.repo}`
        return `<article class="project">
        <img class="preview" src="${base}assets/${item.image}" alt="" width="180" height="110">
        <div class="project-body">
          <span class="category">${t(item.category)}</span>
          <h3><a href="${url}">${item.name}</a></h3>
          <p class="subtitle">${t(item.subtitle)}</p>
          <div class="resources">
            <a href="${url}">${icon('github')}${l('代码','Code')}</a>
            ${item.links.map(([symbol,label,path])=>`<a href="${url}/blob/main/${path}">${icon(symbol)}${t(label)}</a>`).join('\n            ')}
          </div>
          <p class="description">${t(item.text)}</p>
        </div>
      </article>`
      }).join('\n      ')}
    </section>
    <section id="research" aria-labelledby="research-title">
      ${heading('research','📝')}
      <ul class="papers" lang="en">
        ${papers.map(title=>`<li>${escapeText(title)}</li>`).join('\n        ')}
      </ul>
    </section>
    <section id="education" aria-labelledby="education-title">
      ${heading('education','📖')}
      ${education.map(row=>`<div class="education-row">
        <span class="period">${t(row.dates)}</span>
        <div>
          <h3><img class="seal" src="${base}assets/jlu.gif" width="20" height="20" alt="">${t(row.degree)}${l('，',', ')}<a href="${t(p.universityUrl)}">${t(p.university)}</a></h3>
          <p>${l('人工智能学院',t(p.school))}</p>
        </div>
      </div>`).join('\n      ')}
    </section>
  </main>
</div>
<footer><a href="#top">© ${today.getFullYear()} ${t(p.name)}</a> · ${l('最近更新于','Last updated in')} ${updated}</footer>
</body>
</html>
`
  writeFileSync(new URL('docs/'+files[i],import.meta.url),html)
}
