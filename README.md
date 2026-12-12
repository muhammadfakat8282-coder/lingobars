# Lingobars

Learn English with Bars the snow leopard. Interface in Tajik and Russian; Chinese and other languages next.

## What is in the prototype

- Course: English A1, 2 units, 7 lessons (greetings, introductions, *to be*, countries, numbers, family, *have/has*)
- Exercises: new word cards, grammar tips in the learner's language, meaning choice, English choice, sentence building, listening, fill the gap, matching, speaking (speech recognition)
- **Pronunciation check, word by word**: each word of the sentence turns green (understood), orange (it sounded like another word; that word is shown) or red (not heard). The learner sees a score and one tip on the sound Tajik and Russian speakers most often get wrong in that word (th, w, ng, h, long ee, word endings, r), and can tap any word to hear it slowly. Contractions, numbers, hyphens and words that sound alike (to/two/too, there/their…) are not counted as mistakes. The words appear live while speaking.
- Mistakes come back at the end of the lesson; 5 hearts per lesson (unlimited with Premium)
- XP, daily goal, streak, profile; interface language switch (Тоҷикӣ / Русский)
- Installable PWA, works offline

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
```

## Layout

- `src/course/en.ts`: course content (add lessons here)
- `src/exercises/Exercises.tsx`: exercise types
- `src/screens/`: lesson engine, path, results, profile, onboarding
- `src/i18n.ts`: interface text in Tajik and Russian
- `src/speech.ts`: text-to-speech, speech recognition, sounds

## Curriculum

Built on the CEFR levels. The content is our own; no textbook is copied. At the end of each level, the vocabulary is checked against the public Cambridge word lists.

**A1 (done):**
1. Introductions: greetings, name, *to be*, countries, numbers.
2. Family: family words, *have/has*, adjectives.
3. Food and drink: *a/an*, *like/don't like*, café phrases, the present simple.
4. My day: days, time, routines, *-s/-es*, questions with *do/does*.
5. City: places, *there is/are*, directions, transport (*by bus*).
6. Shopping: colours, clothes, *this/these*, prices, shop phrases.
7. Home: rooms, furniture, *on/under/in*, possessives, *'s*.
8. Skills and free time: *can/can't*, *like + -ing*, the present continuous.

**A2 (done):**
9. Yesterday: *was/were*, *-ed* verbs, irregular verbs, *did/didn't*.
10. Plans: *going to*, invitations (*Would you like…?*, *Let's*), the weather and *will*.
11. Comparison: *-er than*, *more* and *better*, *the biggest* and *the most*.
12. Health: the body, *hurts*, *have a cold*, *should*.
13. Travel: the airport, the hotel (*I'd like*), *have to* and *don't have to*.
14. Work: jobs, *always/usually/never*, *Have you ever…?*

**B1 (done):**
15. Experience: the present perfect with *for/since*, *just/already/yet*, and the perfect vs the past simple.
16. Stories: the past continuous, *used to*, and story words (*first, then, suddenly*).
17. *If…*: the first and second conditionals, plus *when*, *unless* and *as soon as*.
18. The world around us: the passive (*is made*, *was built*) and *who/which/that*.
19. Opinions: *I think*, *agree*, *might/must/can't*, *too/enough*.
20. Technology and work: *-ing* or *to*, phone and internet language, job interviews, reported speech.

B1, B2 and C1 units have five lessons each: lesson 4 corrects the mistakes Tajik and Russian speakers typically make with the unit's grammar, and lesson 5 is a **conversation** built on the *reply* exercise (someone speaks, you choose the natural, correct answer).

Every unit also ends with an optional **reading lesson**: a short text or dialogue built from that unit's words and grammar, with listening, a translation on demand and comprehension questions. Reading lessons never block the path.

**B2 (done):**
21. The full story: the past perfect (*had left*), the present perfect continuous (*have been waiting*), and tenses working together in a story.
22. Regrets: the third conditional, *wish* and *if only*, *should have*.
23. News and reporting: reported questions, reporting verbs (*advise, warn, refuse, suggest*), *It is said that…*.
24. Finer grammar: *must/might/can't have*, *be/get used to*, *have something done*.
25. Linking and phrasal verbs: *although/despite/however*, *so/such … that*, *give up, find out, turn down…*.
26. Society and letters: non-defining relative clauses (*who, whose, where*), *the more…, the better*, formal letters.

**Vocabulary by topic** (Words tab): every word has a picture, audio and an example sentence with its translation. Lessons are built from the word list: 8 words a lesson, in two groups of four, then the words inside sentences (listen, build, speak). The words join the review.
- Batch 1 (240 words): food, animals, time and months, clothes, nature and weather, everyday verbs, town and directions, school, jobs, feelings and character.
- Batch 2 (240 words): home, body and health, travel, family and relationships, kitchen and cooking, sport and hobbies (A2); money and shopping, technology, the environment, media and communication (B1).
- Batch 3 (384 words): the doctor and treatment, work and career, shopping and services, character and personality, airport and hotel, university (B1); business and the economy, law and crime, politics and society, science, healthy lifestyle, complex feelings, culture and the arts, relationships, city life, digital life (B2).
- Batch 4 (240 words, C1): thinking and argument, leadership and management, climate and sustainability, the press and influence, psychology and the mind, the state and international relations, finance, innovation and new technology, finer character traits, speech and communication.
- Batch 5 (184 words, A1): the gaps found by comparing the course with the CEFR-J word list: numbers and small words, games and fun, people, everyday actions, things at home, snacks and animals, colours and describing, class talk, transport and buildings.
- Batch 6 (504 words, A2): the A2 gaps: words for learning a language, generations and people, more jobs, the body and personal care, home, cooking, sport and free time, the arts, nature, roads and directions, feelings, character, two sets of key verbs, general ideas, work and organisations, materials, jewellery and clothes, gadgets, linking words, pronouns and time, the state and society, measures, mixed words.
- Batch 7 (480 words, B1): the most useful B1 gaps: five sets of verbs (everyday, body and feelings, work and study, change and movement, relationships), five sets of adjectives (character, opinions, qualities, senses and nature, society and work), and nouns for the home, food and shopping, people and jobs, travel, nature and science, health, history and society, study and work, culture, everyday ideas.
- In all: 2,272 topic words (A1 328, A2 744, B1 720, B2 240, C1 240); with the lesson words, about 2,870 different words.
- Coverage of the CEFR-J list (words that appear somewhere in the app): A1 95%, A2 85%, B1 47%. What is left of A1–A2 is mostly American spellings and word forms that come from words already taught.

Word coverage is checked against the [CEFR-J Wordlist](http://www.cefr-j.org/) (ver. 1.5, Tono Laboratory, Tokyo University of Foreign Studies) and the Octanove Vocabulary Profile C1/C2 (CC BY-SA 4.0), via [Open Language Profiles](https://github.com/openlanguageprofiles/olp-en-cefrj). The lists are used only to find missing words; the app's words, translations and examples are our own.

**C1 (done):** the last level of the English course.
27. Style and emphasis: inversion (*Never have I…*, *Not only… but also*), cleft sentences (*What I need is…*, *It was… that*).
28. Advanced conditionals: mixed conditionals, *provided / unless / otherwise / in case*, *it's time*, *would rather*, *as if*.
29. Natural English: three-part phrasal verbs (*come up with, put up with*), idioms, *make / do / take* collocations.
30. Academic English: the impersonal passive (*is thought to*), hedging (*tend to, it seems*), academic linkers.
31. Discussion and negotiation: strong and soft opinions, conceding (*Admittedly…*), making and turning down offers.
32. Professional English: business emails, describing graphs and trends, IELTS-style speaking.

## Chinese course

The second course: Mandarin Chinese, HSK 1 to HSK 6, for Tajik and Russian speakers. The learner picks a course at the start and can switch any time from the flag at the top; each course keeps its own progress (lesson ids start with `zu`, word keys are characters).

- 137 units, 418 lessons, about 5,200 new words and phrases. HSK 1 (units 1–12): greetings and tones, numbers and family, this and that, food and shopping, time and dates, places, study and work, the day, people and home, travel, feelings and free time. HSK 2 (units 13–21): family and body, colours and things, café and comparing, the city and directions, coming and going, sport and hobbies, school and exams, time and weather, reasons and linking words. HSK 3 (units 22–36): seasons and nature, body and feelings, the home, clothes and shopping, travel, school, work and messages, people, 把/被 and comparing, conditions, order and frequency, opinions, sport and culture, change and help, word builders. HSK 4 (units 37–60): family and character, feelings, body and health, the home, food and taste, money, travel, the city, nature and climate, study, work, communication, arts and media, celebrations and sport, science and society, language and analysis, amounts and change, time, linking words, actions, daily life, prepositions and measure words, verbs and states, people and qualities. HSK 5 (units 61–97): feelings, family and love, the home, food, nature, colours and the body, health, travel, shopping and money, work, technology, media and the arts, society and law, study and science, sport and holidays, looks and character, time, places, talking and opinions, actions, change and results, industry and economy, thinking and facts, attitude adverbs, safety and timing, news and events, qualities, growing up and effort, comparing, using and control, creating and culture, reactions, contact and action, book words, short verbs, describing and the last short words. HSK 6 (units 98–137): the body, medicine, nature and disasters, money, trade, work, media, literature and art, study, the state and law, society, sport, technology and energy, science, travel and the city, the home, food, looks and actions, feelings, character, family, time, deadlines, opinions, danger, management, change, weather and the land, places and qualities, culture and language, effort and change, information, situations and rules, essence and force, links and removal, connectors and set phrases, qualities and actions, time and people, showing and parts, and the last short words.
- HSK 2 grammar notes include 比, 还是, 得, 过, 着, 已经…了, 快要…了, 因为…所以, 虽然…但是, 从…到, 帮/帮忙 and 的/得/地. HSK 3 adds 把, 被, 跟…一样, 如果…就, 只要…就, 只有…才, 不但…而且, 除了…以外, 先…然后, 越来越, 一边…一边, 对…感兴趣, 认为/以为 and 为了. HSK 4 adds 不仅…而且, 无论…都, 即使…也, 既然, 否则, 由于…因此, 连…都, A 不如 B, 之前/之后/之间, 从来不/没, 大约/左右 and the main measure words.
- HSK word lists (Words tab): every word of HSK 1–6 (294 + 197 + 487 + 972 + 1547 + 1684), level by level, with pinyin, meaning, picture and audio, which words are learnt and how well, a search by characters, meaning or toneless pinyin, and a practice button that drills eight words of the level (weakest learnt words first, then new ones). Lists: `src/course/zh_hsk.ts`.
- Vocabulary topics (Words tab): 36 themes, 576 words, each with a picture, a voiced example sentence and pinyin: fruit, vegetables, animals, colours and shapes, family, clothes, transport, the city, countries (with Central Asia), my day, weather, school, the home, the kitchen, jobs, sport, feelings, health, Chinese food and restaurants, shopping, travel, phone and internet, nature, holidays (Spring Festival, Mid-Autumn, Navruz), and for HSK 5: the economy, nature and the environment, law and the state, media, medicine, character; and for HSK 6: business, research, society and order, the arts, the mind, qualities. Each topic has two lessons of eight words, built like the English topics. About half the words are also taught on the path, so progress is shared. Data: `src/course/zh_topics_*.ts`.
- Chinese stories (Stories tab): 24 stories, four per HSK level (a new friend, at the shop, my Sunday, my family; a rainy day, mum's birthday, asking the way, morning runs; the exam, plov for Chinese friends, a train trip, the lost wallet; a job interview, guests in the Pamirs, a letter to mum, the roommate; a work trip to Dushanbe, Li Ming's wedding, the old trade road, a Tajik restaurant in Beijing; our own company, after the earthquake near Kulob, the speech contest, digging at Sarazm). The fourth of each level is in `src/course/zh_stories_b.ts`. Each line is voiced with pinyin and a Tajik/Russian translation, with two to four questions on the way. A story uses only characters taught on the path up to its level (besides 抓饭, 帕米尔, 库洛布 and 萨拉兹姆). Data: `src/course/zh_stories.ts`.
- Level jump (both courses): a new learner can pick a level at the top of the path, and every level not reached yet has a jump button on its first unit. The jump test has 15 questions from the earlier levels (most from the level just before), 3 hearts, and wrong answers do not come back; a pass marks every earlier lesson done and adds its words to review. Code: `src/jump.ts`.
- HSK practice tests: a banner on the path (after the first lesson) opens one test per level. Questions are drawn at random from that level's own exercises and grouped into the exam's sections: listening 听力 (hear a word or a line with the text hidden, choose the meaning or the reply, or write down what was heard), reading 阅读 (fill the gap, find the word) and, from HSK 3, writing 书写 (put the words in order). The test is timed (12–40 minutes), shows no answers until the end, and scores each section out of 100 as HSK does; it passes at 60% (120/200 or 180/300). The result lists every mistake and skipped question with its right answer, and the best score per level is kept. Code: `src/exam.ts`, `src/screens/Exam.tsx`.
- English level tests (A1–C1) work the same way: listening (hear a word or a line, text hidden; write down what was heard), reading (fill the gap, find the word) and writing (put the words in order), 15–28 minutes, each section out of 100, pass at 180/300. Where a level has few meaning questions, listening ones are made from the level's word cards. The banner sits on the English path too.
- The words follow the HSK 1 to HSK 6 lists of the revised HSK 3.0 syllabus (2025): all 294 HSK 1 words are covered, each with its own card (面条儿 appears in the example of 面条), and 196 of the 197 HSK 2 words (游 is taught inside 游泳), all 487 HSK 3 words, all 972 HSK 4 words, all 1,547 HSK 5 words and all 1,684 HSK 6 words. The list comes from [Complete HSK Vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary) (MIT) and is used only to find missing words.
- Pinyin is shown over every character (it can be hidden in the profile); the textbook tone changes of 一 and 不 are applied.
- Chinese voice for listening and the zh-CN recogniser for speaking. Speaking is scored character by character; the right syllable with the wrong tone counts as "almost", with a tone tip.
- Grammar notes compare Chinese with Tajik and Russian (measure words like «нафар» and «дона», the reversed 的 «изофа», time before the verb).
- Sentences in `src/course/zh.ts` and `zh_b.ts` are written with a space between words: the spaces make the word tiles and are not shown. `npm run pinyin` rebuilds `src/course/zh_py.ts` (the pinyin of every word, made with pinyin-pro, with textbook neutral tones fixed by hand).

## Stories

The Stories tab (Ҳикояҳо) has 18 short illustrated stories (A1: 4, A2: 4, B1: 4, B2: 3, C1: 3), told by Bars. The newer ones (a guest from Italy, cleaning Iskanderkul, a job interview, the secret of Sarazm, suzani online, a debate about phones, a village doctor, the Fedchenko glacier) are in `src/course/stories_b.ts`. Lines appear one at a time with audio; the Tajik or Russian translation sits under each line and can be hidden; tap a line to hear it again. Questions in the story must be answered before going on. A story gives 10 XP, plus 5 when every question is right the first time. Stories live in `src/course/stories.ts`.

## Premium

Free: every lesson, review, word list, story and game, all offline; for now also test retakes and the progress stats. Switches in `src/config.ts` move them to Premium: `STORIES_PREMIUM` (only the first story of each level free), `EXAMS_PREMIUM` (each test once), `STATS_PREMIUM`. Premium: practising one's mistakes as often as wanted (free: once a day), unlimited hearts in lessons (free: 5), and with the switches above the stories, test retakes and progress stats (Profile → *Stats*: XP of the last 7 days against the week before, how well the words are remembered with the weakest to practise, and each level's progress and best test score; free learners see it blurred). XP per day is kept in `hist` (120 days) and synced.

- Switch: `PAYWALL_ON` in `src/config.ts`, on. With it `false` nothing is locked. The Premium page is Profile → *Lingobars Premium*; until `ALIF_ON` its pay button says payment is coming. Prices shown there: `PREMIUM_PRICE` in the same file.
- Who has Premium: the `premium` table (`supabase/migrations/0005_premium.sql`), one row per account with an end date. A learner can read only their own row and cannot write it, so nobody can give themselves Premium. The app keeps the end date on the device, so Premium also works offline. Code: `src/premium.ts`, `src/screens/Premium.tsx`.
- Give Premium by hand (a gift, a school), in Supabase → SQL Editor: `select public.grant_premium('learner@example.com', 30);` adds 30 days. A payment provider will later call the same table from a webhook.
- The chat with Bars was taken out of the app; its function (`supabase/functions/bars-chat`) is still in the repository.
- Paying: Alif Acquiring (WebCheckout), with Korti Milli, Alif Mobi, Visa or Mastercard; 25 somoni a month or 199 a year. The learner picks a plan and a way to pay on the Premium page and is sent to Alif's form; Alif notifies `supabase/functions/alif-pay`, which checks the signature, asks Alif for the order's status itself, and only then marks the order paid and adds 30 or 365 days (once, however often Alif repeats the notification). Orders: the `payments` table (`supabase/migrations/0006_payments.sql`).
- To turn payments on: get a merchant terminal from Alif (business acquiring), put `ALIF_TERMINAL_ID` and `ALIF_TERMINAL_PASSWORD` in Supabase → Edge Functions → Secrets (test terminal first; add `ALIF_LIVE=1` for real money), then set `ALIF_ON` in `src/config.ts`. The price charged is set in the function; keep `PREMIUM_PRICE` the same. Payments in the web app only: Apple and Google require their own billing inside store apps.

## Games

- A Games tab (`src/games.ts`, `src/screens/Games.tsx`) with three rounds over the words the learner has met (a new learner plays with the course's first words): *Word rain* (choose the meaning before the word lands; it falls faster as the score grows; 3 lives), *Pairs against the clock* (60 seconds, five pairs at a time, a wrong pair costs 2 seconds) and *Listen and tap* (hear a word, choose its meaning; 3 lives).
- Best scores are kept per game and synced with the account; a round gives 5–20 XP and counts for the streak. Games are free.

## My mistakes

- Every exercise answered wrong is kept (`src/mistakes.ts`): in lessons, word reviews, placement tests and practice tests. The Words tab shows the list's size, and the path shows a banner once there are 3 or more.
- A mistakes practice takes the 10 latest; what is answered right at the first try leaves the list, and fixed words also move up in their review boxes. The list syncs with the account.
- Free learners practise their mistakes once a day; Premium as often as wanted.

## Emails

- `supabase/functions/bars-mail` sends a welcome email (Tajik or Russian, by the learner's UI language) about 10 minutes after an account is confirmed. With the `PREMIUM_SALE=1` secret it also sends one Premium email after 5 days. Learners who already have Premium get no sales email.
- Mail goes through Resend. Secrets: `RESEND_API_KEY`; optional `MAIL_FROM` (default `Lingobars <bars@lingobars.com>`). The domain must be verified in Resend (DNS records at the registrar).
- Migration `0007_mail.sql` adds `mail_log` (each kind is sent once), `mail_optout`, and a pg_cron job that calls the function every 15 minutes. Every email has a signed one-click unsubscribe link.
- Links in emails open the web app; `/?premium=1` opens the Premium page. This is how store-app users can reach payment without a payment button inside the app.

## Landing page and SEO

- New visitors at `/` see a landing page (Tajik); `/ru/` is the Russian one. The CTA opens the app with `/?app=1&lang=tg|ru`, which preselects the UI language. Returning learners (saved progress, `?app`, `?premium`, or the installed app) skip the landing and go straight to the app. The app code itself is unchanged.
- Texts, meta tags (Open Graph, hreflang), JSON-LD and the gate script live in `scripts/landing.ts`; `vite.config.ts` injects them into `index.html`.
- `scripts/seo.ts` runs after `vite build` (`npm run seo`) and writes static pages: `/ru/`, `/words/`, `/hsk/1/`…`/hsk/6/` (hanzi, pinyin, Tajik, Russian) and `/english/a1/`…`/english/c1/`, plus `sitemap.xml` and `robots.txt`. The service worker does not take over these paths.
- Images: `public/og.jpg` (link preview), `public/bars.svg`, `public/shots/*` (screenshots on the landing).

- After every deploy the workflow sends the page list to Yandex and Bing with IndexNow (key file in `public/`).

## Android app (Google Play)

- Made with PWABuilder (pwabuilder.com → lingobars.com → Android). Package `com.lingobars.app`, start URL `/?store=1`. It opens the site, so site changes reach the app at once.
- PWABuilder's signing key (`signing.keystore`, `signing-key-info.txt`) is kept by the owner, never in the repository.
- `public/.well-known/assetlinks.json` links the app to the site (no browser bar). It needs two SHA-256 fingerprints: PWABuilder's key and the Play app signing key (Play Console → Test and release → App integrity). Don't remove either.
- For now `PAYWALL_ON` is off: everything is free for everyone (5 hearts a lesson) and Premium is shown nowhere.
- The store app marks itself (`lingobars:store` in localStorage) and then shows no Premium or prices and locks nothing (`IN_STORE` in `src/config.ts`): Play allows only Google Play billing for digital goods.

## Day and night

- Profile → *Намуди зоҳирӣ / Оформление*: day, night or auto (the phone's setting). Kept on the device (`lingobars:theme`, `src/theme.ts`); `index.html` sets `data-theme` on `<html>` before the first paint. Dark colours live in `src/index.css` both under the media query and under `[data-theme=dark]`: add new ones to both.

## Opening animation

- `index.html` shows Bars, the logo and a loading bar when the app (not the landing) opens: once per browser session, at least 1.3 s, until React has drawn. Dark mode and reduced motion are handled.

## Privacy and account deletion

- `/privacy/` (written by `scripts/seo.ts`): the privacy policy in Tajik and Russian; Google Play needs its URL. `/privacy/#delete` explains account deletion.
- Profile → Account → *Delete account* calls the `bars-delete` function (Verify JWT on, no secrets), which deletes the auth user; every table with learner data cascades. Progress on the device stays.

## Daily reminder

Profile → *Daily reminder*: the learner picks a time; if they have not practised by then, a push notification comes (Web Push, no third-party service).

Setup, once:
1. Supabase → Edge Functions → new function `bars-push`, code from `supabase/functions/bars-push/index.ts`; turn **off** "Verify JWT".
2. Supabase → SQL Editor → run `supabase/migrations/0003_push.sql` (tables + a pg_cron job every 15 minutes).

No secrets: the function creates its VAPID key pair on first use and keeps it in `app_keys` (service role only). On iPhone, notifications work only after *Add to Home Screen* (iOS 16.4+).

## Roadmap

1. More A1–A2 content, review mode with spaced repetition
2. Accounts and cloud sync
3. AI conversation partner (Bars) that explains mistakes in Tajik/Russian
4. Pronunciation scoring per sound from the audio itself (today: per word, from speech recognition)
5. Android/iOS store apps
6. Chinese course
