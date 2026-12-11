import type { L } from '../types'
import type { Story, StoryLine, StoryQuiz } from './stories'

// More English stories: a fourth for A2 and B1, and the first three for B2 and C1.
const l = (tg: string, ru: string): L => ({ tg, ru })
const ln = (en: string, tg: string, ru: string, who?: L): StoryLine => ({ en, tr: l(tg, ru), ...(who ? { who } : {}) })
/** The right answer is written first; it is moved to a fixed place that depends on the question. */
const qz = (q: string, tg: string, ru: string, opts: string[]): StoryQuiz => {
  const at = q.length % opts.length
  const o = [...opts.slice(1)]
  o.splice(at, 0, opts[0])
  return { q, qtr: l(tg, ru), opts: o, ans: at }
}

const GUEST = l('Меҳмон', 'Гость')
const GRANNY = l('Бибӣ', 'Бабушка')
const MANAGER = l('Мудир', 'Менеджер')
const NIGORA = l('Нигора', 'Нигора')
const PROF = l('Профессор', 'Профессор')
const NURSE = l('Ҳамшира', 'Медсестра')

export const STORIES_B: Story[] = [
  // ---- A2 ----
  {
    id: 's-guest',
    level: 'A2',
    colors: ['#fef3c7', '#b45309'],
    props: '🍉 🫖 🏡',
    title: l('Меҳмон аз Италия', 'Гость из Италии'),
    steps: [
      ln('Last summer a tourist from Italy stayed with my family in Istaravshan.', 'Тобистони гузашта як сайёҳ аз Италия дар хонаи мо дар Истаравшан монд.', 'Прошлым летом у нашей семьи в Истаравшане жил турист из Италии.'),
      ln('His name was Marco. He was tall and he smiled all the time.', 'Номаш Марко буд. Ӯ қадбаланд буд ва ҳамеша табассум мекард.', 'Его звали Марко. Он был высоким и всё время улыбался.'),
      ln('My grandmother made plov for him on the first evening.', 'Бибиам шоми аввал барояш ош пухт.', 'В первый вечер бабушка приготовила для него плов.'),
      qz('Where did Marco come from?', 'Марко аз куҷо омада буд?', 'Откуда приехал Марко?', ['Italy', 'Spain', 'France']),
      ln('Eat more, please! You are our guest.', 'Боз хӯред, лутфан! Шумо меҳмони мо ҳастед.', 'Ешьте ещё, пожалуйста! Вы наш гость.', GRANNY),
      ln('Thank you, but I can\'t eat any more! It was delicious.', 'Ташаккур, аммо дигар хӯрда наметавонам! Хеле болаззат буд.', 'Спасибо, но я больше не могу! Было очень вкусно.', GUEST),
      ln('The next day I showed him the old fortress and the bazaar.', 'Рӯзи дигар ман ба ӯ қалъаи кӯҳна ва бозорро нишон додам.', 'На следующий день я показал ему старую крепость и базар.'),
      ln('He bought a knife from a local master as a present for his father.', 'Ӯ аз як устои маҳаллӣ барои падараш корд ҳамчун тӯҳфа харид.', 'Он купил у местного мастера нож в подарок отцу.'),
      qz('What did Marco buy for his father?', 'Марко барои падараш чӣ харид?', 'Что Марко купил отцу?', ['a knife', 'a hat', 'some apricots']),
      ln('In the evening we sat in the garden and ate cold watermelon.', 'Бегоҳ мо дар боғ нишастем ва тарбузи хунук хӯрдем.', 'Вечером мы сидели в саду и ели холодный арбуз.'),
      ln('Marco taught me some Italian words, and I taught him some Tajik words.', 'Марко ба ман чанд калимаи итолиёвӣ ёд дод, ман ба ӯ чанд калимаи тоҷикӣ.', 'Марко научил меня нескольким итальянским словам, а я его — таджикским.'),
      ln('When he left, he said: "Your home is like my second home."', 'Вақте ки рафт, гуфт: «Хонаи шумо мисли хонаи дуюми ман аст».', 'Уезжая, он сказал: «Ваш дом — как мой второй дом».'),
      qz('What did Marco say about the home?', 'Марко дар бораи хона чӣ гуфт?', 'Что Марко сказал о доме?', ['it is like his second home', 'it is too small', 'it is very old']),
      ln('Now we write to each other every month.', 'Ҳоло мо ҳар моҳ ба ҳамдигар менависем.', 'Теперь мы переписываемся каждый месяц.'),
    ],
  },
  // ---- B1 ----
  {
    id: 's-clean',
    level: 'B1',
    colors: ['#bae6fd', '#0369a1'],
    props: '🏞️ 🗑️ 🧤',
    title: l('Кӯли тоза', 'Чистое озеро'),
    steps: [
      ln('Every spring my university organises a trip to Iskanderkul, a beautiful mountain lake.', 'Ҳар баҳор донишгоҳи мо ба Искандаркӯл, кӯли зебои кӯҳӣ, сафар ташкил мекунад.', 'Каждую весну наш университет организует поездку на Искандеркуль, красивое горное озеро.'),
      ln('But this year the trip was different: we went there to clean the shore.', 'Аммо имсол сафар дигар хел буд: мо барои тоза кардани соҳил рафтем.', 'Но в этом году поездка была особенной: мы поехали убирать берег.'),
      ln('When we arrived, we were shocked by the amount of plastic bottles and bags.', 'Вақте ки расидем, аз миқдори шишаҳо ва халтаҳои пластикӣ ҳайрон шудем.', 'Когда мы приехали, нас поразило количество пластиковых бутылок и пакетов.'),
      qz('Why did the students go to the lake this year?', 'Донишҷӯён имсол барои чӣ ба кӯл рафтанд?', 'Зачем студенты поехали на озеро в этом году?', ['to clean the shore', 'to go swimming', 'to catch fish']),
      ln('We divided into groups. Some collected rubbish, others sorted it.', 'Мо ба гурӯҳҳо тақсим шудем. Баъзеҳо партовро ҷамъ мекарданд, дигарон ҷудо мекарданд.', 'Мы разделились на группы. Одни собирали мусор, другие сортировали.'),
      ln('Nigora had brought gloves and big bags for everyone.', 'Нигора барои ҳама дастпӯшак ва халтаҳои калон оварда буд.', 'Нигора привезла для всех перчатки и большие мешки.'),
      ln('If every visitor took their rubbish home, we wouldn\'t need to do this.', 'Агар ҳар меҳмон партовашро ба хона мебурд, ин кор лозим намешуд.', 'Если бы каждый посетитель забирал мусор домой, это было бы не нужно.', NIGORA),
      qz('What had Nigora brought?', 'Нигора чӣ оварда буд?', 'Что привезла Нигора?', ['gloves and bags', 'food and tea', 'a tent']),
      ln('By the evening we had filled more than eighty bags.', 'То бегоҳ мо зиёда аз ҳаштод халта пур кардем.', 'К вечеру мы наполнили больше восьмидесяти мешков.'),
      ln('A local driver offered to take them to the recycling centre for free.', 'Як ронандаи маҳаллӣ пешниҳод кард, ки онҳоро ройгон ба маркази коркард барад.', 'Местный водитель предложил бесплатно отвезти их в пункт переработки.'),
      ln('Tired but happy, we sat by the clean water and watched the sunset.', 'Монда, вале хурсанд, мо дар назди оби тоза нишастем ва ғуруби офтобро тамошо кардем.', 'Уставшие, но довольные, мы сидели у чистой воды и смотрели на закат.'),
      qz('How many bags did they fill?', 'Онҳо чанд халта пур карданд?', 'Сколько мешков они наполнили?', ['more than eighty', 'about ten', 'two hundred']),
      ln('We have decided to come back every spring and invite more people.', 'Мо қарор додем, ки ҳар баҳор бармегардем ва одамони бештарро даъват мекунем.', 'Мы решили возвращаться каждую весну и звать больше людей.'),
    ],
  },
  // ---- B2 ----
  {
    id: 's-interview',
    level: 'B2',
    colors: ['#ddd6fe', '#6d28d9'],
    props: '💼 💻 🤝',
    title: l('Мусоҳибаи корӣ', 'Собеседование'),
    steps: [
      ln('I had been preparing for this interview for weeks, yet my hands were still shaking.', 'Ман ҳафтаҳо ба ин мусоҳиба омода мешудам, вале дастонам ҳанӯз меларзиданд.', 'Я готовился к этому собеседованию неделями, но руки всё равно дрожали.'),
      ln('The company, a software start-up in Dushanbe, was looking for a junior developer who could work with international clients.', 'Ширкат — як стартапи нармафзор дар Душанбе — барномасози ҷавонеро меҷуст, ки бо мизоҷони хориҷӣ кор карда тавонад.', 'Компания — стартап в Душанбе — искала начинающего разработчика для работы с иностранными клиентами.'),
      ln('So, tell me about a project you\'re proud of.', 'Хуб, дар бораи лоиҳае, ки бо он фахр мекунед, нақл кунед.', 'Итак, расскажите о проекте, которым вы гордитесь.', MANAGER),
      ln('I described the app I had built for my cousin\'s bakery, which lets customers order bread before it sells out.', 'Ман дар бораи барномае гуфтам, ки барои нонвойхонаи писарамакам сохта будам: харидорон нонро то тамом шудан фармоиш медиҳанд.', 'Я рассказал о приложении для пекарни моего двоюродного брата: клиенты заказывают хлеб, пока он не закончился.'),
      qz('What was the app for?', 'Барнома барои чӣ буд?', 'Для чего было приложение?', ['ordering bread from a bakery', 'learning Chinese', 'booking taxis']),
      ln('Then she asked the question I had been dreading: "What is your biggest weakness?"', 'Баъд ӯ саволеро дод, ки аз он метарсидам: «Камбудии бузургтарини шумо чист?»', 'Затем она задала вопрос, которого я боялся: «Какая ваша главная слабость?»'),
      ln('Instead of giving a rehearsed answer, I admitted that I find it hard to ask for help.', 'Ба ҷои ҷавоби азёдкарда, ман иқрор шудам, ки кӯмак пурсидан бароям душвор аст.', 'Вместо заученного ответа я признался, что мне трудно просить о помощи.'),
      ln('I explained that I had started pairing with a friend on difficult problems, and that it had made me much faster.', 'Фаҳмондам, ки бо дӯстам дар масъалаҳои душвор якҷоя кор карданро сар кардам ва ин маро хеле тезтар кард.', 'Я объяснил, что начал решать сложные задачи вместе с другом, и это сделало меня намного быстрее.'),
      qz('What weakness did the narrator admit?', 'Нақлкунанда кадом камбудиашро иқрор кард?', 'В какой слабости признался рассказчик?', ['asking for help is hard for him', 'he is always late', 'he cannot use computers']),
      ln('Honesty like that is rarer than you\'d think. We value people who can learn.', 'Чунин ростқавлӣ нисбат ба он ки фикр мекунед, камтар вомехӯрад. Мо одамонеро қадр мекунем, ки ёд гирифта метавонанд.', 'Такая честность встречается реже, чем вы думаете. Мы ценим людей, способных учиться.', MANAGER),
      ln('The last part of the interview was entirely in English, and I was glad I had practised every day.', 'Қисми охири мусоҳиба пурра бо забони англисӣ буд ва ман хурсанд будам, ки ҳар рӯз машқ карда будам.', 'Последняя часть собеседования была полностью на английском, и я радовался, что занимался каждый день.'),
      ln('Two days later I received an email that began with the word "Congratulations".', 'Ду рӯз пас ман мактубе гирифтам, ки бо калимаи «Табрик» сар мешуд.', 'Через два дня мне пришло письмо, которое начиналось со слова «Поздравляем».'),
      qz('How did the email begin?', 'Мактуб бо чӣ сар мешуд?', 'С чего начиналось письмо?', ['Congratulations', 'Unfortunately', 'Dear customer']),
    ],
  },
  {
    id: 's-sarazm',
    level: 'B2',
    colors: ['#e7e5e4', '#57534e'],
    props: '🏺 ⛏️ 🗺️',
    title: l('Сирри Саразм', 'Тайна Саразма'),
    steps: [
      ln('Not far from Panjakent lie the remains of Sarazm, one of the oldest towns in Central Asia.', 'Дар наздикии Панҷакент харобаҳои Саразм, яке аз қадимтарин шаҳрҳои Осиёи Миёна ҷойгиранд.', 'Недалеко от Пенджикента находятся остатки Саразма, одного из древнейших городов Центральной Азии.'),
      ln('People were living there more than five thousand years ago, long before the Silk Road existed.', 'Одамон дар он ҷо беш аз панҷ ҳазор сол пеш, хеле пеш аз пайдоиши Роҳи Абрешим, зиндагӣ мекарданд.', 'Люди жили там более пяти тысяч лет назад, задолго до появления Шёлкового пути.'),
      ln('The site was discovered by chance in 1976, when a farmer found a bronze axe in his field.', 'Ин макон соли 1976 тасодуфан кашф шуд, вақте ки деҳқоне дар заминаш табари биринҷӣ ёфт.', 'Место обнаружили случайно в 1976 году, когда фермер нашёл в поле бронзовый топор.'),
      qz('How was Sarazm discovered?', 'Саразм чӣ гуна кашф шуд?', 'Как был обнаружен Саразм?', ['a farmer found an axe', 'from a satellite photo', 'a tourist got lost']),
      ln('Last autumn our history club was allowed to visit the excavation with an archaeologist.', 'Тирамоҳи гузашта ба маҳфили таърихии мо иҷозат доданд, ки бо як бостоншинос ҷои кофтуковро бинем.', 'Прошлой осенью нашему историческому кружку разрешили посетить раскопки с археологом.'),
      ln('Look at these beads. The stone comes from Afghanistan and the shells from the Indian Ocean.', 'Ба ин мӯҳраҳо нигаред. Санг аз Афғонистон ва садафҳо аз уқёнуси Ҳинд омадаанд.', 'Посмотрите на эти бусины. Камень из Афганистана, а ракушки — из Индийского океана.', PROF),
      ln('That means Sarazm was a trading centre connecting distant regions.', 'Ин маънои онро дорад, ки Саразм маркази тиҷоратӣ буд, ки минтақаҳои дурро мепайваст.', 'Это значит, что Саразм был торговым центром, связывавшим далёкие регионы.', PROF),
      qz('What do the beads prove?', 'Мӯҳраҳо чиро собит мекунанд?', 'Что доказывают бусины?', ['Sarazm traded with distant regions', 'people made beads from sand', 'the town was built last century']),
      ln('The most famous find is the grave of a woman, now called the "Princess of Sarazm".', 'Машҳуртарин бозёфт қабри занест, ки ҳоло «Маликаи Саразм» ном дорад.', 'Самая известная находка — могила женщины, которую теперь называют «Принцессой Саразма».'),
      ln('She was buried with jewellery made of gold, silver and precious stones.', 'Ӯро бо ҷавоҳироти тиллоӣ, нуқрагӣ ва сангҳои қиматбаҳо дафн карда буданд.', 'Её похоронили с украшениями из золота, серебра и драгоценных камней.'),
      ln('In 2010 Sarazm became the first UNESCO World Heritage Site in Tajikistan.', 'Соли 2010 Саразм аввалин ёдгории Мероси ҷаҳонии ЮНЕСКО дар Тоҷикистон шуд.', 'В 2010 году Саразм стал первым объектом Всемирного наследия ЮНЕСКО в Таджикистане.'),
      qz('What happened in 2010?', 'Соли 2010 чӣ шуд?', 'Что произошло в 2010 году?', ['it became a World Heritage Site', 'it was destroyed', 'a new town was built on it']),
      ln('Walking home, I realised that history is not only in books. Sometimes it is right under our feet.', 'Дар роҳи хона фаҳмидам, ки таърих на танҳо дар китобҳост. Баъзан он дар зери пои мост.', 'По дороге домой я понял, что история не только в книгах. Иногда она прямо у нас под ногами.'),
    ],
  },
  {
    id: 's-suzani',
    level: 'B2',
    colors: ['#fecdd3', '#be123c'],
    props: '🧵 🌺 📦',
    title: l('Сӯзанӣ дар интернет', 'Сюзане в интернете'),
    steps: [
      ln('My aunt Gulnora has been embroidering suzani since she was a girl, just like her mother and grandmother.', 'Аммаам Гулнора аз хурдӣ сӯзанӣ медӯзад, мисли модар ва бибиаш.', 'Моя тётя Гульнора вышивает сюзане с детства, как её мама и бабушка.'),
      ln('For years she sold them at the bazaar in Khujand, but tourists rarely came and prices were low.', 'Солҳо онҳоро дар бозори Хуҷанд мефурӯхт, аммо сайёҳон кам меомаданд ва нархҳо паст буданд.', 'Годами она продавала их на базаре в Худжанде, но туристы приходили редко, а цены были низкими.'),
      qz('Where did Gulnora sell her suzani at first?', 'Гулнора аввал сӯзаниҳояшро дар куҷо мефурӯхт?', 'Где Гульнора сначала продавала сюзане?', ['at the bazaar in Khujand', 'in a museum', 'online']),
      ln('Last year I suggested opening an online shop, and to my surprise, she agreed.', 'Соли гузашта ман пешниҳод кардам, ки дӯкони интернетӣ кушоем ва ба ҳайрати ман, ӯ розӣ шуд.', 'В прошлом году я предложил открыть интернет-магазин, и, к моему удивлению, она согласилась.'),
      ln('We photographed each piece in daylight and wrote the story behind every pattern.', 'Мо ҳар асарро дар рӯшноии рӯз сурат гирифтем ва қиссаи паси ҳар нақшро навиштем.', 'Мы фотографировали каждую работу при дневном свете и писали историю каждого узора.'),
      ln('The pomegranate means many children, and the almond flower means hope.', 'Анор маънои фарзандони бисёр ва гули бодом маънои умедро дорад.', 'Гранат означает много детей, а цветок миндаля — надежду.', l('Гулнора', 'Гульнора')),
      qz('What does the almond flower mean?', 'Гули бодом чӣ маъно дорад?', 'Что означает цветок миндаля?', ['hope', 'wealth', 'many children']),
      ln('For the first two months we sold almost nothing, and I started to doubt the idea.', 'Ду моҳи аввал мо қариб чизе нафурӯхтем ва ман ба ин фикр шубҳа кардам.', 'Первые два месяца мы почти ничего не продали, и я начал сомневаться в идее.'),
      ln('Then a designer in Germany shared our photos, and within a week we had orders from six countries.', 'Баъд як дизайнер дар Олмон суратҳои моро паҳн кард ва дар як ҳафта аз шаш кишвар фармоиш гирифтем.', 'Потом дизайнер из Германии поделилась нашими фото, и за неделю пришли заказы из шести стран.'),
      ln('Now my aunt has trained five young women from her neighbourhood, who earn money without leaving home.', 'Ҳоло аммаам панҷ духтари ҷавони маҳалласро омӯзонд, ки бе тарки хона пул кор мекунанд.', 'Теперь тётя обучила пять молодых женщин из своего квартала, которые зарабатывают, не выходя из дома.'),
      qz('How many women has Gulnora trained?', 'Гулнора чанд занро омӯзонд?', 'Скольких женщин обучила Гульнора?', ['five', 'two', 'twenty']),
      ln('What she values most, she says, is that the old patterns will not be forgotten.', 'Ба гуфтаи ӯ, аз ҳама бештар қадр мекунад, ки нақшҳои қадима фаромӯш намешаванд.', 'Больше всего, говорит она, она ценит то, что старые узоры не будут забыты.'),
    ],
  },
  // ---- C1 ----
  {
    id: 's-debate',
    level: 'C1',
    colors: ['#cbd5e1', '#1e293b'],
    props: '📱 🎤 ⚖️',
    title: l('Мубоҳиса дар бораи телефонҳо', 'Дебаты о смартфонах'),
    steps: [
      ln('The motion for the university debate final was provocative: "Smartphones have done more harm than good to young people."', 'Мавзӯи финали мубоҳисаи донишгоҳ ҷасурона буд: «Смартфонҳо ба ҷавонон бештар зарар расониданд, то фоида».', 'Тема финала университетских дебатов была провокационной: «Смартфоны принесли молодёжи больше вреда, чем пользы».'),
      ln('To my dismay, I was assigned to argue in favour, even though I spend half my day on my phone.', 'Ба ноумедии ман, ба ман гуфтанд, ки тарафдори ин фикр баҳс кунам, ҳарчанд худам нисфи рӯзро бо телефон мегузаронам.', 'К моему огорчению, мне досталась позиция «за», хотя сам я провожу полдня в телефоне.'),
      ln('Preparing my case forced me to confront my own habits, which turned out to be rather uncomfortable.', 'Омодагӣ ба баҳс маро водор кард, ки ба одатҳои худам рӯ ба рӯ шавам ва ин хеле ногувор буд.', 'Подготовка заставила меня взглянуть на собственные привычки, что оказалось довольно неприятно.'),
      qz('Which side was the narrator asked to argue?', 'Ба нақлкунанда гуфтанд, ки кадом тарафро ҳимоя кунад?', 'Какую сторону должен был защищать рассказчик?', ['that phones did more harm', 'that phones did more good', 'he could choose freely']),
      ln('I argued that constant notifications fragment our attention, making deep reading and sustained thought increasingly rare.', 'Ман исбот кардам, ки огоҳиҳои доимӣ диққати моро пора-пора мекунанд ва хониши амиқ ва тафаккури давомдорро камёб мегардонанд.', 'Я утверждал, что постоянные уведомления дробят наше внимание, делая глубокое чтение и долгие размышления всё более редкими.'),
      ln('My opponent, Nigora, countered brilliantly: for a girl in a remote village, a phone may be the only door to education.', 'Рақибам Нигора олиҷаноб ҷавоб дод: барои духтаре дар деҳаи дурдаст телефон шояд ягона дари таҳсил бошад.', 'Моя соперница Нигора блестяще возразила: для девочки в отдалённом кишлаке телефон может быть единственной дверью к образованию.'),
      ln('Blaming the device is easy. The real question is who designs it, and to what end.', 'Айбдор кардани дастгоҳ осон аст. Саволи аслӣ ин аст, ки онро кӣ ва бо кадом мақсад тарҳрезӣ мекунад.', 'Винить устройство легко. Настоящий вопрос — кто его проектирует и с какой целью.', NIGORA),
      qz('What was Nigora\'s main point?', 'Фикри асосии Нигора чӣ буд?', 'В чём был главный аргумент Нигоры?', ['a phone can open the door to education', 'phones should be banned', 'phones are too expensive']),
      ln('The judges awarded the victory to her team, and frankly, I could not have disagreed with them.', 'Довариён ғалабаро ба дастаи ӯ доданд ва рости гап, ман бо онҳо розӣ набудан наметавонистам.', 'Судьи присудили победу её команде, и, честно говоря, я не мог с ними не согласиться.'),
      ln('Yet losing taught me more than winning might have: an argument is strongest when it acknowledges the other side.', 'Аммо бохт ба ман бештар аз ғалаба ёд дод: далел вақте қавитар аст, ки тарафи муқобилро эътироф мекунад.', 'Но поражение научило меня большему, чем могла бы победа: аргумент сильнее всего, когда признаёт другую сторону.'),
      qz('What did the narrator learn from losing?', 'Нақлкунанда аз бохт чӣ омӯхт?', 'Чему научило рассказчика поражение?', ['a strong argument acknowledges the other side', 'never to take part in debates', 'phones are always harmful']),
      ln('These days I keep my phone in another room while I study, a small compromise that both teams might endorse.', 'Ҳоло ҳангоми дарс телефонамро дар ҳуҷраи дигар мегузорам — созиши хурде, ки шояд ҳар ду даста дастгирӣ кунанд.', 'Теперь, когда учусь, я оставляю телефон в другой комнате — маленький компромисс, который, пожалуй, одобрили бы обе команды.'),
    ],
  },
  {
    id: 's-doctor',
    level: 'C1',
    colors: ['#ccfbf1', '#0f766e'],
    props: '🩺 🏘️ 🚑',
    title: l('Духтури деҳа', 'Сельский врач'),
    steps: [
      ln('When Farrukh graduated from medical school with honours, everyone assumed he would take a position in a city hospital or abroad.', 'Вақте ки Фаррух донишкадаи тиббиро бо дипломи аъло хатм кард, ҳама гумон доштанд, ки ӯ дар беморхонаи шаҳр ё дар хориҷ кор мекунад.', 'Когда Фаррух с отличием окончил медицинский, все были уверены, что он устроится в городскую больницу или уедет за границу.'),
      ln('Instead, he returned to his native village near Kulob, where the clinic had been without a doctor for three years.', 'Ба ҷои ин, ӯ ба деҳаи зодгоҳаш дар наздикии Кӯлоб баргашт, ки дармонгоҳаш се сол бе духтур монда буд.', 'Вместо этого он вернулся в родное село под Кулябом, где в амбулатории три года не было врача.'),
      qz('How long had the clinic been without a doctor?', 'Дармонгоҳ чанд вақт бе духтур буд?', 'Сколько времени амбулатория была без врача?', ['three years', 'three months', 'ten years']),
      ln('The building was in a sorry state: the roof leaked, and the only equipment was a blood pressure monitor older than he was.', 'Бино дар ҳолати бад буд: бом об мегузаронд ва ягона таҷҳизот дастгоҳи фишорсанҷе буд, ки аз худи ӯ калонтар буд.', 'Здание было в плачевном состоянии: крыша протекала, а единственным оборудованием был тонометр старше самого Фарруха.'),
      ln('Doctor, people are already queuing outside, and it isn\'t even seven o\'clock.', 'Духтур, мардум аллакай дар берун навбат истодаанд, ҳол он ки ҳанӯз соати ҳафт нашудааст.', 'Доктор, люди уже стоят в очереди, а ещё нет и семи.', NURSE),
      ln('Within months he had persuaded the local council to repair the roof and had raised funds online for an ultrasound machine.', 'Дар чанд моҳ ӯ шӯрои маҳаллиро қонеъ кард, ки бомро таъмир кунад ва барои дастгоҳи УЗИ дар интернет маблағ ҷамъ кард.', 'За несколько месяцев он убедил местный совет починить крышу и собрал в интернете деньги на аппарат УЗИ.'),
      qz('What did Farrukh raise money for?', 'Фаррух барои чӣ маблағ ҷамъ кард?', 'На что Фаррух собрал деньги?', ['an ultrasound machine', 'a new car', 'his own house']),
      ln('What struck him most was not the lack of medicine, but how often people delayed treatment until it was almost too late.', 'Ӯро на камбуди дору, балки он ҳайрон кард, ки мардум табобатро то лаҳзаи қариб дермонда ба таъхир меандохтанд.', 'Больше всего его поразила не нехватка лекарств, а то, как часто люди откладывали лечение до последнего.'),
      ln('So he began giving short talks at weddings and in the mosque courtyard about recognising early warning signs.', 'Барои ҳамин ӯ дар тӯйҳо ва дар ҳавлии масҷид дар бораи шинохтани аломатҳои аввалини беморӣ суҳбатҳои кӯтоҳ мекард.', 'Поэтому он начал проводить короткие беседы на свадьбах и во дворе мечети о том, как распознать первые тревожные признаки.'),
      ln('Some colleagues in the capital call his choice a waste of talent. Farrukh disagrees.', 'Баъзе ҳамкорон дар пойтахт интихоби ӯро беҳуда сарф кардани истеъдод меноманд. Фаррух розӣ нест.', 'Некоторые коллеги в столице называют его выбор пустой тратой таланта. Фаррух не согласен.'),
      ln('Talent is measured not by where you work, but by how much difference you make there.', 'Истеъдод на бо ҷои кор, балки бо он ки дар он ҷо чӣ қадар тағйирот ба вуҷуд меоварӣ, чен карда мешавад.', 'Талант измеряется не тем, где ты работаешь, а тем, насколько ты там что-то меняешь.', l('Фаррух', 'Фаррух')),
      qz('How does Farrukh measure talent?', 'Фаррух истеъдодро бо чӣ чен мекунад?', 'Чем Фаррух измеряет талант?', ['by the difference you make', 'by your salary', 'by the city you work in']),
    ],
  },
  {
    id: 's-glacier',
    level: 'C1',
    colors: ['#e0f2fe', '#075985'],
    props: '🏔️ 🧊 🌡️',
    title: l('Пиряхи хомӯш', 'Тихий ледник'),
    steps: [
      ln('The Fedchenko Glacier, stretching for over seventy kilometres, is among the longest glaciers outside the polar regions.', 'Пиряхи Федченко, ки беш аз ҳафтод километр дароз аст, аз дарозтарин пиряхҳои берун аз минтақаҳои қутбӣ мебошад.', 'Ледник Федченко длиной более семидесяти километров — один из самых длинных ледников за пределами полярных областей.'),
      ln('My sister, a hydrologist, spent last summer there measuring how quickly it is retreating.', 'Хоҳарам, ки гидролог аст, тобистони гузаштаро дар он ҷо гузаронд ва чен мекард, ки пирях то чӣ андоза зуд коҳиш меёбад.', 'Моя сестра-гидролог провела там прошлое лето, измеряя, как быстро он отступает.'),
      qz('What was the narrator\'s sister measuring?', 'Хоҳари нақлкунанда чиро чен мекард?', 'Что измеряла сестра рассказчика?', ['how fast the glacier is retreating', 'the height of the mountains', 'the number of tourists']),
      ln('When she came home, she showed us two photographs of the same valley, taken eighty years apart.', 'Вақте ки ба хона омад, ба мо ду сурати як водиро нишон дод, ки бо фарқи ҳаштод сол гирифта шуда буданд.', 'Вернувшись домой, она показала нам две фотографии одной долины, сделанные с разницей в восемьдесят лет.'),
      ln('In the older one, the ice filled the valley almost to the ridges; in the recent one, bare rock dominated the view.', 'Дар сурати кӯҳна ях водиро қариб то қаторкӯҳҳо пур карда буд; дар сурати нав сангҳои бараҳна бартарӣ доштанд.', 'На старом снимке лёд заполнял долину почти до гребней; на новом преобладали голые скалы.'),
      ln('People think of glaciers as frozen and permanent. In fact, they are our water bank, and we are spending the savings.', 'Мардум пиряхҳоро яхбаста ва абадӣ мепиндоранд. Дар асл, онҳо бонки оби мо ҳастанд ва мо пасандозро сарф карда истодаем.', 'Люди считают ледники застывшими и вечными. На самом деле это наш водный банк, и мы тратим сбережения.', l('Хоҳар', 'Сестра')),
      qz('What does the sister call glaciers?', 'Хоҳар пиряхҳоро чӣ меномад?', 'Как сестра называет ледники?', ['a water bank', 'a frozen museum', 'a dangerous enemy']),
      ln('Most of the water in the Amu Darya, on which millions of farmers downstream depend, originates in these mountains.', 'Қисми зиёди оби Амударё, ки миллионҳо деҳқонони поёноб ба он вобастаанд, аз ҳамин кӯҳҳо сарчашма мегирад.', 'Большая часть воды Амударьи, от которой зависят миллионы фермеров ниже по течению, берёт начало в этих горах.'),
      ln('In the short term, faster melting actually increases river flow, which can create a dangerous illusion of abundance.', 'Дар муддати кӯтоҳ обшавии тезтар ҷараёни дарёро зиёд мекунад, ки метавонад тасаввуроти хатарноки фаровониро ба вуҷуд оварад.', 'В краткосрочной перспективе ускоренное таяние даже увеличивает сток рек, что может создать опасную иллюзию изобилия.'),
      qz('Why can faster melting be misleading?', 'Чаро обшавии тез метавонад гумроҳкунанда бошад?', 'Почему ускоренное таяние может вводить в заблуждение?', ['it briefly increases river flow', 'it makes the water warmer', 'it stops the rivers']),
      ln('My sister insists that despair is not an option: better irrigation and regional cooperation could still make a real difference.', 'Хоҳарам таъкид мекунад, ки ноумедӣ роҳи ҳал нест: обёрии беҳтар ва ҳамкории минтақавӣ ҳанӯз метавонанд тағйироти воқеӣ ба бор оранд.', 'Сестра настаивает, что отчаяние — не выход: лучшее орошение и региональное сотрудничество ещё могут многое изменить.'),
      ln('Since then, whenever I turn on the tap, I picture that silent river of ice, slowly giving us everything it has.', 'Аз он вақт ҳар гоҳ ки кранро мекушоям, он дарёи хомӯши яхро тасаввур мекунам, ки оҳиста ҳар чӣ доштааст, ба мо медиҳад.', 'С тех пор, открывая кран, я представляю эту тихую ледяную реку, которая медленно отдаёт нам всё, что у неё есть.'),
    ],
  },
]
