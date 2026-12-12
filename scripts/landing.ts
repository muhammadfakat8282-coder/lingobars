// The public face of lingobars.com for search engines and first-time visitors: the landing page
// (Tajik at /, Russian at /ru/) and the shared look of the word-list pages. Plain HTML strings:
// the Tajik landing is written into index.html at build time (vite.config.ts), the rest by scripts/seo.ts.

export const SITE = 'https://lingobars.com'
export type Lang = 'tg' | 'ru'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

type Copy = {
  title: string
  desc: string
  h1: string
  sub: string
  cta: string
  other: string
  feats: [string, string, string][]
  screensH: string
  shots: [string, string][]
  listsH: string
  listsTx: string
  faqH: string
  faq: [string, string][]
  end: string
}

const C: Record<Lang, Copy> = {
  tg: {
    title: 'Lingobars — забони англисӣ ва чиниро ройгон омӯзед',
    desc: 'Барномаи ройгон барои омӯзиши забони англисӣ (A1–C1) ва чинӣ (HSK 1–6) бо забони тоҷикӣ: дарсҳои кӯтоҳ, ҳикояҳо, бозиҳо ва санҷишҳои HSK. Бе интернет ҳам кор мекунад.',
    h1: 'Забони англисӣ ва чиниро бо Барс омӯзед',
    sub: 'Дарсҳои кӯтоҳ бо забони тоҷикӣ — ҳар рӯз 5–10 дақиқа. Ройгон ва бе реклама.',
    cta: 'Ройгон оғоз кунед',
    other: 'Русская версия',
    feats: [
      ['🗣️', 'Бо забони худатон', 'Ҳар қоида ва ҳар калима бо тоҷикӣ фаҳмонда мешавад, на бо забони бегона.'],
      ['🇨🇳', 'Чинӣ: HSK 1–6', '418 дарс ва зиёда аз 5 300 калима бо пиньин ва овоз. Санҷишҳои озмоишии HSK бо вақт.'],
      ['🇬🇧', 'Англисӣ: A1–C1', 'Аз «Hello» то сатҳи пешрафта: грамматика, гуфтугӯ ва зиёда аз 2 800 калима.'],
      ['📚', '42 ҳикоя', 'Ҳикояҳои кӯтоҳ дар бораи Тоҷикистон — аз Хуҷанд то Кӯлоб — бо овоз, тарҷума ва саволҳо.'],
      ['🎮', 'Бозиҳо', 'Борони калимаҳо, ҷуфтҳо бо вақт ва «Гӯш кун ва зан»: калимаҳо бо бозӣ дар ёд мемонанд.'],
      ['🧠', 'Такрори оқилона', 'Барс калимаҳоеро, ки фаромӯш мекунед, дар вақташ боз нишон медиҳад ва хатоҳоятонро ҷамъ мекунад.'],
      ['📴', 'Бе интернет', 'Пас аз кушодани аввал дарсҳо бе интернет ҳам кор мекунанд — дар роҳ, дар деҳа, дар ҳавопаймо.'],
      ['🔥', 'Одати ҳаррӯза', 'XP, рӯзҳои пайдарпай, ҳадафи рӯзона ва ёдраскунӣ ба шумо кӯмак мекунанд, ки ҳар рӯз омӯзед.'],
    ],
    screensH: 'Ин тавр менамояд',
    shots: [
      ['path', 'Роҳи дарсҳо'],
      ['lesson', 'Машқҳо бо овоз'],
      ['stories', 'Ҳикояҳо'],
      ['games', 'Бозиҳо'],
    ],
    listsH: 'Рӯйхати калимаҳо',
    listsTx: 'Ҳамаи калимаҳои ҳар сатҳ бо тарҷумаи тоҷикӣ ва русӣ:',
    faqH: 'Саволҳои зиёд додашаванда',
    faq: [
      ['Lingobars ройгон аст?', 'Ҳа. Ҳама чиз ройгон аст: дарсҳо, ҳикояҳо, бозиҳо, калимаҳо ва санҷишҳо. Реклама ҳам нест.'],
      ['Барои кӣ мувофиқ аст?', 'Барои ҳама — аз сифр то сатҳи пешрафта. Агар забонро каме донед, санҷиши кӯтоҳи сатҳро супоред ва аз ҷои худ оғоз кунед.'],
      ['Чӣ тавр онро дар телефон насб кунам?', 'Lingobars-ро дар браузер кушоед ва «Ба экрани асосӣ илова кардан»-ро интихоб кунед. Пас аз ин он мисли барномаи оддӣ кушода мешавад ва бе интернет ҳам кор мекунад.'],
      ['Пешрафти ман гум намешавад?', 'Пешрафт дар дастгоҳ нигоҳ дошта мешавад. Агар бо почтаи электронӣ ҳисоб кушоед, он дар ҳамаи дастгоҳҳоятон ҳамоҳанг мешавад.'],
      ['Санҷишҳои HSK ба имтиҳони воқеӣ монанданд?', 'Санҷиш мисли HSK қисмҳои шунидан, хондан ва навиштан, вақт ва холи гузариш дорад. Он нишон медиҳад, ки шумо ба имтиҳони воқеӣ чӣ қадар омодаед.'],
    ],
    end: 'Имрӯз аввалин дарсро гузаред — ҳамагӣ 5 дақиқа.',
  },
  ru: {
    title: 'Lingobars — учите английский и китайский бесплатно',
    desc: 'Бесплатное приложение для изучения английского (A1–C1) и китайского (HSK 1–6) на русском и таджикском: короткие уроки, истории, игры и пробные экзамены HSK. Работает и без интернета.',
    h1: 'Учите английский и китайский вместе с Барсом',
    sub: 'Короткие уроки на русском языке — 5–10 минут в день. Бесплатно и без рекламы.',
    cta: 'Начать бесплатно',
    other: 'Версияи тоҷикӣ',
    feats: [
      ['🗣️', 'На вашем языке', 'Каждое правило и каждое слово объясняется по-русски или по-таджикски.'],
      ['🇨🇳', 'Китайский: HSK 1–6', '418 уроков и более 5 300 слов с пиньинем и озвучкой. Пробные экзамены HSK на время.'],
      ['🇬🇧', 'Английский: A1–C1', 'От «Hello» до продвинутого уровня: грамматика, разговор и более 2 800 слов.'],
      ['📚', '42 истории', 'Короткие истории о Таджикистане — от Худжанда до Куляба — с озвучкой, переводом и вопросами.'],
      ['🎮', 'Игры', 'Дождь из слов, пары на время и «Слушай и жми»: слова запоминаются в игре.'],
      ['🧠', 'Умное повторение', 'Барс показывает слова, которые вы забываете, в нужный момент и собирает ваши ошибки.'],
      ['📴', 'Без интернета', 'После первого открытия уроки работают и без интернета — в дороге, в кишлаке, в самолёте.'],
      ['🔥', 'Привычка', 'XP, серия дней, цель на день и напоминания помогают заниматься каждый день.'],
    ],
    screensH: 'Как это выглядит',
    shots: [
      ['path', 'Путь уроков'],
      ['lesson', 'Упражнения с озвучкой'],
      ['stories', 'Истории'],
      ['games', 'Игры'],
    ],
    listsH: 'Списки слов',
    listsTx: 'Все слова каждого уровня с переводом на русский и таджикский:',
    faqH: 'Частые вопросы',
    faq: [
      ['Lingobars бесплатный?', 'Да. Всё бесплатно: уроки, истории, игры, слова и тесты. И без рекламы.'],
      ['Кому подходит?', 'Всем — с нуля до продвинутого уровня. Если вы уже немного знаете язык, пройдите короткий тест уровня и начните со своего места.'],
      ['Как установить на телефон?', 'Откройте Lingobars в браузере и выберите «На экран „Домой“» (или «Установить приложение»). Он будет открываться как обычное приложение и работать без интернета.'],
      ['Мой прогресс не потеряется?', 'Прогресс сохраняется на устройстве. Если создать аккаунт по электронной почте, он синхронизируется на всех ваших устройствах.'],
      ['Тесты HSK похожи на настоящий экзамен?', 'Как в HSK, в тесте есть аудирование, чтение и письмо, ограничение по времени и проходной балл. Он показывает, насколько вы готовы к настоящему экзамену.'],
    ],
    end: 'Пройдите первый урок сегодня — всего 5 минут.',
  },
}

/** The word lists: path segment, label, and which pages exist. */
export const LISTS: { path: string; label: string }[] = [
  ...[1, 2, 3, 4, 5, 6].map((n) => ({ path: `hsk/${n}/`, label: `HSK ${n}` })),
  ...['A1', 'A2', 'B1', 'B2', 'C1'].map((lv) => ({ path: `english/${lv.toLowerCase()}/`, label: `English ${lv}` })),
]

/** The look shared by the landing and the word pages. */
export const CSS = `
#landing,.pg{--teal:#12a4a0;--teal-d:#0b7f7c;--teal-l:#e3f6f5;--apricot:#ff9b3d;--violet:#7a5af5;--ink:#1d2433;--soft:#5f6879;--line:#e3e7ee;--card:#f5f7fa;font-family:Rubik,system-ui,sans-serif;color:var(--ink);background:#fff;line-height:1.5}
#landing *,.pg *{box-sizing:border-box}
.lg-wrap{max-width:1040px;margin:0 auto;padding:0 20px}
.lg-top{display:flex;align-items:center;justify-content:space-between;padding:18px 0}
.lg-logo{font-weight:800;font-size:26px;color:var(--teal);text-decoration:none}.lg-logo span{color:var(--apricot)}
.lg-lang{color:var(--soft);text-decoration:none;font-weight:600;border:2px solid var(--line);border-radius:12px;padding:6px 12px}
.lg-hero{display:grid;grid-template-columns:1.2fr .8fr;gap:30px;align-items:center;padding:30px 0 50px}
.lg-hero h1{font-size:clamp(32px,5vw,52px);line-height:1.1;margin:0 0 16px}
.lg-hero p{font-size:20px;color:var(--soft);margin:0 0 26px}
.lg-hero img{width:100%;max-width:320px;justify-self:center}
.lg-cta{display:inline-block;background:var(--teal);color:#fff;text-decoration:none;font-weight:800;font-size:20px;padding:16px 34px;border-radius:18px;border-bottom:5px solid var(--teal-d);text-transform:uppercase;letter-spacing:.02em}
.lg-cta:active{transform:translateY(3px);border-bottom-width:2px}
.lg-sec{padding:40px 0}.lg-sec h2{font-size:30px;margin:0 0 22px;text-align:center}
.lg-feats{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px}
.lg-feat{border:2px solid var(--line);border-radius:20px;padding:20px}
.lg-feat i{font-style:normal;font-size:34px}.lg-feat h3{margin:8px 0 6px;font-size:19px}.lg-feat p{margin:0;color:var(--soft)}
.lg-shots{display:flex;gap:18px;overflow-x:auto;padding:4px 4px 14px;scroll-snap-type:x mandatory;justify-content:safe center}
.lg-shots figure{margin:0;flex:0 0 220px;scroll-snap-align:center;text-align:center}
.lg-shots img{width:220px;height:446px;object-fit:cover;object-position:top;border-radius:26px;border:6px solid var(--ink);display:block}
.lg-shots figcaption{margin-top:8px;font-weight:600;color:var(--soft)}
.lg-lists{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.lg-lists a{text-decoration:none;color:var(--teal-d);background:var(--teal-l);font-weight:700;padding:10px 16px;border-radius:14px}
.lg-faq{max-width:760px;margin:0 auto}
.lg-faq details{border:2px solid var(--line);border-radius:16px;padding:14px 18px;margin-bottom:10px}
.lg-faq summary{font-weight:700;font-size:18px;cursor:pointer}.lg-faq p{margin:10px 0 0;color:var(--soft)}
.lg-end{text-align:center;background:linear-gradient(135deg,var(--teal-l),#fff4e8);border-radius:28px;padding:40px 20px;margin:20px 0 40px}
.lg-end p{font-size:22px;font-weight:700;margin:0 0 20px}
.lg-foot{border-top:1px solid var(--line);padding:22px 0 40px;color:var(--soft);font-size:14px;display:flex;flex-wrap:wrap;gap:8px 18px;justify-content:center}
.lg-foot a{color:var(--soft)}
.pg-text{max-width:720px}.pg-text h2{font-size:20px;margin:26px 0 6px}.pg-text p{line-height:1.6;margin:6px 0}.pg-text hr{border:0;border-top:1px solid var(--line);margin:40px 0}
@media (max-width:720px){.lg-hero{grid-template-columns:1fr;text-align:center;padding-top:10px}.lg-hero img{max-width:200px;grid-row:1}.lg-cta{display:block;text-align:center}}
.pg h1{font-size:clamp(28px,4vw,40px);line-height:1.15;margin:10px 0 12px}
.pg .lead{color:var(--soft);font-size:17px;margin:0 0 6px}
.pg-cta{margin:20px 0 26px}
.pg-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 20px}
.pg-tabs a{text-decoration:none;color:var(--soft);border:2px solid var(--line);font-weight:700;padding:6px 12px;border-radius:12px;font-size:14px}
.pg-tabs a[aria-current]{color:#fff;background:var(--teal);border-color:var(--teal)}
.pg table{width:100%;border-collapse:collapse;font-size:16px}
.pg th{text-align:left;color:var(--soft);font-size:13px;text-transform:uppercase;letter-spacing:.04em;border-bottom:2px solid var(--line);padding:8px}
.pg td{border-bottom:1px solid var(--line);padding:9px 8px;vertical-align:top}
.pg td.w{font-weight:700;font-size:18px;white-space:nowrap}.pg td.zh{font-size:22px}.pg td.py{color:var(--teal-d)}
.pg .n{color:var(--soft);width:44px}
`

const pageUrl = (lang: Lang) => (lang === 'tg' ? `${SITE}/` : `${SITE}/ru/`)
const start = (lang: Lang) => `/?app=1&lang=${lang}`

/** The landing page's body, for one language. */
export const landingBody = (lang: Lang) => {
  const c = C[lang]
  return `<div id="landing"><div class="lg-wrap">
<header class="lg-top"><a class="lg-logo" href="${lang === 'tg' ? '/' : '/ru/'}">Lingo<span>bars</span></a><a class="lg-lang" href="${lang === 'tg' ? '/ru/' : '/'}" hreflang="${lang === 'tg' ? 'ru' : 'tg'}">${c.other}</a></header>
<section class="lg-hero"><div><h1>${esc(c.h1)}</h1><p>${esc(c.sub)}</p><a class="lg-cta" href="${start(lang)}">${esc(c.cta)}</a></div><img src="/bars.svg" alt="Барс" width="320" height="320"></section>
<section class="lg-sec"><div class="lg-feats">${c.feats.map(([i, h, p]) => `<div class="lg-feat"><i aria-hidden="true">${i}</i><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</div></section>
<section class="lg-sec"><h2>${esc(c.screensH)}</h2><div class="lg-shots">${c.shots.map(([f, cap]) => `<figure><img src="/shots/${f}-${lang}.jpg" alt="${esc(cap)}" width="375" height="760" loading="lazy"><figcaption>${esc(cap)}</figcaption></figure>`).join('')}</div></section>
<section class="lg-sec"><h2>${esc(c.listsH)}</h2><p style="text-align:center;color:var(--soft)">${esc(c.listsTx)}</p><div class="lg-lists">${LISTS.map((l) => `<a href="/${l.path}">${l.label}</a>`).join('')}</div></section>
<section class="lg-sec lg-faq"><h2>${esc(c.faqH)}</h2>${c.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>
<section class="lg-end"><p>${esc(c.end)}</p><a class="lg-cta" href="${start(lang)}">${esc(c.cta)}</a></section>
<footer class="lg-foot"><span>© ${new Date().getFullYear()} Lingobars</span><a href="/" hreflang="tg">Тоҷикӣ</a><a href="/ru/" hreflang="ru">Русский</a><a href="/privacy/">Махфият · Конфиденциальность</a></footer>
</div></div>`
}

/** Search engine and link-preview tags of a page. */
export const metaTags = (o: { title: string; desc: string; url: string; lang: Lang; alt?: boolean }) =>
  [
    `<title>${esc(o.title)}</title>`,
    `<meta name="description" content="${esc(o.desc)}">`,
    `<link rel="canonical" href="${o.url}">`,
    ...(o.alt ? [`<link rel="alternate" hreflang="tg" href="${SITE}/">`, `<link rel="alternate" hreflang="ru" href="${SITE}/ru/">`, `<link rel="alternate" hreflang="x-default" href="${SITE}/">`] : []),
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="Lingobars">`,
    `<meta property="og:title" content="${esc(o.title)}">`,
    `<meta property="og:description" content="${esc(o.desc)}">`,
    `<meta property="og:url" content="${o.url}">`,
    `<meta property="og:image" content="${SITE}/og.jpg">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:locale" content="${o.lang === 'tg' ? 'tg_TJ' : 'ru_RU'}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
  ].join('\n    ')

/** Structured data: the app, and the questions and answers. */
const jsonLd = (lang: Lang) => {
  const c = C[lang]
  const data = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Lingobars',
      url: pageUrl(lang),
      description: c.desc,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Any',
      inLanguage: [lang, lang === 'tg' ? 'ru' : 'tg'],
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'TJS' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ]
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`
}

/**
 * Shows the landing only to a first-time visitor in a browser: someone who has used the app,
 * the installed app, and links into the app (?app, ?premium, ?paid) go straight in.
 */
export const GATE = `<script>(function(){var q=new URLSearchParams(location.search),s=null;try{s=JSON.parse(localStorage.getItem('lingobars:v1')||'null')}catch(e){}
if(q.has('store')||document.referrer.indexOf('android-app://com.lingobars.app')===0){try{localStorage.setItem('lingobars:store','1')}catch(e){}q.delete('store');q.set('app','1')}
var app=(s&&s.ui)||q.has('app')||q.has('premium')||q.has('paid')||matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if(app){document.documentElement.classList.add('in-app');if(q.has('app')){q.delete('app');var r=q.toString();history.replaceState(null,'',location.pathname+(r?'?'+r:''))}}})()</script>
<style>html.in-app #landing{display:none}html:not(.in-app) #root{display:none}${CSS}</style>`

/** What the build writes into index.html: the Tajik landing's tags and body. */
export const landingHead = () => [metaTags({ title: C.tg.title, desc: C.tg.desc, url: pageUrl('tg'), lang: 'tg', alt: true }), jsonLd('tg'), GATE].join('\n    ')

/** A complete static page (the Russian landing, the word lists). */
export const page = (o: { lang: Lang; title: string; desc: string; url: string; body: string; alt?: boolean; ld?: boolean }) => `<!doctype html>
<html lang="${o.lang}">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#12a4a0">
    <link rel="icon" type="image/svg+xml" href="/favicon.svg">
    <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;600;700;800&display=swap" rel="stylesheet">
    ${metaTags(o)}
    ${o.ld ? jsonLd(o.lang) : ''}
    <style>body{margin:0}${CSS}</style>
  </head>
  <body>
${o.body}
  </body>
</html>
`

export const ruLanding = () => page({ lang: 'ru', title: C.ru.title, desc: C.ru.desc, url: pageUrl('ru'), body: landingBody('ru'), alt: true, ld: true })
