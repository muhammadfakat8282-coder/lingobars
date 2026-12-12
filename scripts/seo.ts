// Writes the static pages for search engines into dist/ after `vite build`: the Russian landing (/ru/),
// a word-list page for each HSK level and English level, the index of lists, sitemap.xml and robots.txt.
// Run by `npm run build` (see package.json).
import { mkdirSync, writeFileSync } from 'node:fs'
import { COURSES } from '../src/course'
import { TOPICS } from '../src/course/topics'
import { hskWords } from '../src/review'
import { pinyinLine } from '../src/zh'
import { LISTS, SITE, page, ruLanding } from './landing'
import type { L } from '../src/types'

const OUT = 'dist'
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const write = (path: string, html: string) => {
  mkdirSync(`${OUT}/${path}`, { recursive: true })
  writeFileSync(`${OUT}/${path}index.html`, html)
}

/** English words by level: the path's words in unit order, then the topic words. */
const enByLevel = () => {
  const seen = new Set<string>()
  const by: Record<string, { en: string; tr: L }[]> = {}
  const add = (lv: string, en: string, tr: L) => {
    const k = en.toLowerCase()
    if (seen.has(k) || en.includes('→')) return
    seen.add(k)
    ;(by[lv] ??= []).push({ en, tr })
  }
  for (const u of COURSES.en.units) for (const l of u.lessons) for (const e of l.ex) if (e.k === 'new') add(u.level, e.en, e.tr)
  for (const t of TOPICS) for (const w of t.words) add(t.level, w.en, w.tr)
  return by
}

const head = (here: string) => `<div class="pg"><div class="lg-wrap">
<header class="lg-top"><a class="lg-logo" href="/">Lingo<span>bars</span></a><a class="lg-lang" href="/ru/">Русский</a></header>
<nav class="pg-tabs" aria-label="Lists">${LISTS.map((l) => `<a href="/${l.path}"${l.path === here ? ' aria-current="page"' : ''}>${l.label}</a>`).join('')}</nav>`
const foot = `<footer class="lg-foot"><span>© ${new Date().getFullYear()} Lingobars</span><a href="/">Тоҷикӣ</a><a href="/ru/">Русский</a><a href="/words/">Рӯйхатҳо · Списки</a><a href="/privacy/">Махфият · Конфиденциальность</a></footer></div></div>`
const cta = `<div class="pg-cta"><a class="lg-cta" href="/?app=1">Бо Lingobars омӯзед · Учить с Lingobars</a></div>`

const urls: string[] = [`${SITE}/`, `${SITE}/ru/`, `${SITE}/words/`]

write('ru/', ruLanding())

for (const n of [1, 2, 3, 4, 5, 6]) {
  const ws = hskWords(n)
  const path = `hsk/${n}/`
  const rows = ws.map((w, i) => `<tr><td class="n">${i + 1}</td><td class="w zh" lang="zh">${esc(w.en)}</td><td class="py">${esc(pinyinLine(w.en))}</td><td>${esc(w.tr.tg)}</td><td>${esc(w.tr.ru)}</td></tr>`).join('\n')
  const body = `${head(path)}
<h1>Калимаҳои HSK ${n} · Слова HSK ${n}</h1>
<p class="lead">Ҳамаи ${ws.length} калимаи сатҳи HSK ${n} бо пиньин ва тарҷумаи тоҷикӣ ва русӣ. Онҳоро дар Lingobars бо овоз, машқ ва бозиҳо омӯзед.</p>
<p class="lead">Все ${ws.length} слов уровня HSK ${n} с пиньинем и переводом на таджикский и русский. Учите их в Lingobars с озвучкой, упражнениями и играми.</p>
${cta}
<table><thead><tr><th>#</th><th>汉字</th><th>Pinyin</th><th>Тоҷикӣ</th><th>Русский</th></tr></thead><tbody>
${rows}
</tbody></table>
${cta}
${foot}`
  write(path, page({ lang: 'tg', title: `Калимаҳои HSK ${n} бо тарҷумаи тоҷикӣ · Слова HSK ${n} с переводом — Lingobars`, desc: `${ws.length} калимаи HSK ${n} бо пиньин ва тарҷумаи тоҷикӣ ва русӣ. ${ws.length} слов HSK ${n} с пиньинем и переводом на русский и таджикский.`, url: `${SITE}/${path}`, body }))
  urls.push(`${SITE}/${path}`)
}

const en = enByLevel()
for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1']) {
  const ws = en[lv] ?? []
  const path = `english/${lv.toLowerCase()}/`
  const rows = ws.map((w, i) => `<tr><td class="n">${i + 1}</td><td class="w" lang="en">${esc(w.en)}</td><td>${esc(w.tr.tg)}</td><td>${esc(w.tr.ru)}</td></tr>`).join('\n')
  const body = `${head(path)}
<h1>Калимаҳои англисӣ ${lv} · Английские слова ${lv}</h1>
<p class="lead">${ws.length} калима ва ибораи англисии сатҳи ${lv} бо тарҷумаи тоҷикӣ ва русӣ. Онҳоро дар Lingobars бо овоз, машқ ва бозиҳо омӯзед.</p>
<p class="lead">${ws.length} английских слов и выражений уровня ${lv} с переводом на таджикский и русский. Учите их в Lingobars с озвучкой, упражнениями и играми.</p>
${cta}
<table><thead><tr><th>#</th><th>English</th><th>Тоҷикӣ</th><th>Русский</th></tr></thead><tbody>
${rows}
</tbody></table>
${cta}
${foot}`
  write(path, page({ lang: 'tg', title: `Калимаҳои англисӣ ${lv} бо тарҷумаи тоҷикӣ · Английские слова ${lv} с переводом — Lingobars`, desc: `${ws.length} калимаи англисии сатҳи ${lv} бо тарҷумаи тоҷикӣ ва русӣ. ${ws.length} английских слов уровня ${lv} с переводом.`, url: `${SITE}/${path}`, body }))
  urls.push(`${SITE}/${path}`)
}

write(
  'words/',
  page({
    lang: 'tg',
    title: 'Рӯйхати калимаҳо: HSK ва англисӣ · Списки слов HSK и английского — Lingobars',
    desc: 'Калимаҳои HSK 1–6 ва англисӣ A1–C1 бо тарҷумаи тоҷикӣ ва русӣ. Слова HSK 1–6 и английского A1–C1 с переводом.',
    url: `${SITE}/words/`,
    body: `${head('words/')}
<h1>Рӯйхати калимаҳо · Списки слов</h1>
<p class="lead">Калимаҳои ҳар сатҳ бо тарҷумаи тоҷикӣ ва русӣ. Слова каждого уровня с переводом на таджикский и русский.</p>
<div class="lg-lists" style="justify-content:flex-start;margin:20px 0">${LISTS.map((l) => `<a href="/${l.path}">${l.label}</a>`).join('')}</div>
${cta}
${foot}`,
  }),
)

// The privacy policy (Google Play needs its URL) with how to delete the account (#delete).
const sec = (h: string, ps: string[]) => `<h2>${h}</h2>${ps.map((x) => `<p>${x}</p>`).join('')}`
write(
  'privacy/',
  page({
    lang: 'tg',
    title: 'Сиёсати махфият · Политика конфиденциальности — Lingobars',
    desc: 'Lingobars чӣ маълумот нигоҳ медорад ва чӣ тавр ҳисобро нест кардан мумкин аст. Какие данные хранит Lingobars и как удалить аккаунт.',
    url: `${SITE}/privacy/`,
    body: `${head('privacy/')}
<div class="pg-text">
<h1>Сиёсати махфият</h1>
<p class="lead">Санаи охирин тағйир: 12.12.2026</p>
${sec('Чӣ нигоҳ медорем', [
  'Бе ҳисоб: пешрафти шумо (дарсҳо, калимаҳо, XP) танҳо дар дастгоҳи шумо нигоҳ дошта мешавад ва ба сервер намеравад.',
  'Бо ҳисоб: почтаи электронӣ, пароли рамзгузошта ва пешрафти омӯзиш дар сервер (Supabase) нигоҳ дошта мешаванд, то дар ҳама дастгоҳҳо як хел бошад.',
  'Ёдраскунӣ: агар онро фаъол кунед, суроғаи огоҳиномаи браузер, вақти ёдраскунӣ ва минтақаи вақт нигоҳ дошта мешаванд.',
  'Почта: пас аз сабти ном як мактуби хушомадгӯӣ мефиристем (тавассути Resend). Дар ҳар мактуб пайванди бекор кардан ҳаст.',
])}
${sec('Чӣ намекунем', ['Реклама нест. Маълумоти шуморо намефурӯшем ва ба касе барои реклама намедиҳем. Барои ҳисоб кардани ташрифҳо ягон хидмати пайгирӣ истифода намешавад.'])}
${sec('Овоз ва микрофон', ['Хондани матн ва шинохтани нутқ дар худи браузер ё телефон кор мекунанд. Lingobars сабти овози шуморо нигоҳ намедорад.'])}
${sec('Нест кардани ҳисоб', [
  '<span id="delete"></span>Дар барнома ё дар lingobars.com: <b>Профил → Ҳисоб → Нест кардани ҳисоб</b>. Ҳисоб ва ҳамаи маълумоти он дар сервер фавран ва абадан нест карда мешаванд.',
])}
<hr>
<h1 lang="ru">Политика конфиденциальности</h1>
<div lang="ru">
<p class="lead">Последнее изменение: 12.12.2026</p>
${sec('Что мы храним', [
  'Без аккаунта: ваш прогресс (уроки, слова, XP) хранится только на вашем устройстве и не отправляется на сервер.',
  'С аккаунтом: электронная почта, зашифрованный пароль и прогресс обучения хранятся на сервере (Supabase), чтобы он был одинаковым на всех устройствах.',
  'Напоминания: если вы их включили, хранятся адрес push-уведомлений браузера, время напоминания и часовой пояс.',
  'Почта: после регистрации мы отправляем одно приветственное письмо (через Resend). В каждом письме есть ссылка для отписки.',
])}
${sec('Чего мы не делаем', ['Рекламы нет. Мы не продаём ваши данные и не передаём их никому для рекламы. Сервисы отслеживания и аналитики не используются.'])}
${sec('Голос и микрофон', ['Озвучка и распознавание речи работают в самом браузере или телефоне. Lingobars не хранит записи вашего голоса.'])}
${sec('Удаление аккаунта', [
  'В приложении или на lingobars.com: <b>Профиль → Аккаунт → Удалить аккаунт</b>. Аккаунт и все его данные на сервере удаляются сразу и навсегда.',
])}
</div>
</div>
${foot}`,
  }),
)
urls.push(`${SITE}/privacy/`)

const today = new Date().toISOString().slice(0, 10)
writeFileSync(`${OUT}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`)
writeFileSync(`${OUT}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log(`seo: ${urls.length} pages`)
