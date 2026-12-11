import type { L } from '../types'

/** One line of a story. `who` names the speaker in a dialogue; without it Bars is telling the story. */
export type StoryLine = { en: string; tr: L; who?: L }
/** A question in the middle of a story: it must be answered before the story goes on. */
export type StoryQuiz = { q: string; qtr: L; opts: string[]; ans: number }
export type StoryStep = StoryLine | StoryQuiz
export type Story = {
  id: string
  level: string
  colors: [string, string]
  /** Things drawn on the cover, separated by spaces. */
  props: string
  title: L
  steps: StoryStep[]
}

import { STORIES_B } from './stories_b'

export const isQuiz = (s: StoryStep): s is StoryQuiz => 'q' in s

const l = (tg: string, ru: string): L => ({ tg, ru })
const ln = (en: string, tg: string, ru: string, who?: L): StoryLine => ({ en, tr: l(tg, ru), ...(who ? { who } : {}) })
/** The right answer is written first; it is moved to a fixed place that depends on the question. */
const qz = (q: string, tg: string, ru: string, opts: string[]): StoryQuiz => {
  const at = q.length % opts.length
  const o = [...opts.slice(1)]
  o.splice(at, 0, opts[0])
  return { q, qtr: l(tg, ru), opts: o, ans: at }
}

const MUM = l('Модар', 'Мама')
const BARS = l('Барс', 'Барс')
const GRANNY = l('Бибӣ', 'Бабушка')
const SELLER = l('Фурӯшанда', 'Продавец')
const BOSS = l('Сардор', 'Начальник')
const DRIVER = l('Ронанда', 'Водитель')

const BASE: Story[] = [
  {
    id: 's-autumn',
    level: 'A1',
    colors: ['#fde68a', '#f97316'],
    props: '🍂 🍁 🍎',
    title: l('Фасли дӯстдоштаи ман', 'Моё любимое время года'),
    steps: [
      ln('Hello, friends!', 'Салом, дӯстон!', 'Привет, друзья!'),
      ln('My name is Bars. I am a snow leopard.', 'Номи ман Барс аст. Ман паланги барфӣ ҳастам.', 'Меня зовут Барс. Я снежный барс.'),
      ln('I live in the Pamir Mountains.', 'Ман дар кӯҳҳои Помир зиндагӣ мекунам.', 'Я живу в горах Памира.'),
      ln('Today I want to talk about my favourite season.', 'Имрӯз мехоҳам дар бораи фасли дӯстдоштаам гап занам.', 'Сегодня я хочу рассказать о своём любимом времени года.'),
      ln('My favourite season is autumn.', 'Фасли дӯстдоштаи ман тирамоҳ аст.', 'Моё любимое время года — осень.'),
      qz('What is Bars\'s favourite season?', 'Фасли дӯстдоштаи Барс кадом аст?', 'Какое любимое время года у Барса?', ['autumn', 'summer', 'winter']),
      ln('In autumn the air is cool and fresh.', 'Тирамоҳ ҳаво салқин ва тоза аст.', 'Осенью воздух прохладный и свежий.'),
      ln('The leaves are yellow, orange and red.', 'Баргҳо зард, норинҷӣ ва сурх мешаванд.', 'Листья жёлтые, оранжевые и красные.'),
      ln('In the villages people pick apples and grapes.', 'Дар деҳаҳо мардум себ ва ангур мечинанд.', 'В деревнях люди собирают яблоки и виноград.'),
      ln('My friend Zarina gives me a sweet apple.', 'Дӯстам Зарина ба ман себи ширин медиҳад.', 'Моя подруга Зарина даёт мне сладкое яблоко.'),
      qz('What does Zarina give Bars?', 'Зарина ба Барс чӣ медиҳад?', 'Что Зарина даёт Барсу?', ['an apple', 'some grapes', 'a scarf']),
      ln('In the evening it is cold, so I wear my green scarf.', 'Бегоҳ хунук аст, барои ҳамин ман шарфи сабзамро мепӯшам.', 'Вечером холодно, поэтому я надеваю зелёный шарф.'),
      ln('I sit by the window and drink hot tea.', 'Ман дар назди тиреза нишаста чойи гарм менӯшам.', 'Я сижу у окна и пью горячий чай.'),
      ln('Autumn is quiet and beautiful.', 'Тирамоҳ ором ва зебост.', 'Осень тихая и красивая.'),
      ln('What is your favourite season?', 'Фасли дӯстдоштаи шумо кадом аст?', 'А какое ваше любимое время года?'),
    ],
  },
  {
    id: 's-family',
    level: 'A1',
    colors: ['#bae6fd', '#0ea5e9'],
    props: '🏔️ 🏠 👨‍👩‍👧',
    title: l('Оилаи Барс', 'Семья Барса'),
    steps: [
      ln('This is my family.', 'Ин оилаи ман аст.', 'Это моя семья.'),
      ln('We live in a small house near a river.', 'Мо дар хонаи хурде дар назди дарё зиндагӣ мекунем.', 'Мы живём в маленьком доме у реки.'),
      ln('My mother is a teacher. She is very kind.', 'Модарам муаллим аст. Ӯ хеле меҳрубон аст.', 'Моя мама — учительница. Она очень добрая.'),
      ln('My father is a doctor. He works in a hospital in Khorog.', 'Падарам духтур аст. Ӯ дар беморхонаи Хоруғ кор мекунад.', 'Мой папа — врач. Он работает в больнице в Хороге.'),
      qz('Where does Bars\'s father work?', 'Падари Барс дар куҷо кор мекунад?', 'Где работает папа Барса?', ['in a hospital', 'in a school', 'in a shop']),
      ln('I have one sister and two brothers.', 'Ман як хоҳар ва ду бародар дорам.', 'У меня одна сестра и два брата.'),
      ln('My sister is ten. She loves books.', 'Хоҳарам даҳсола аст. Ӯ китобро дӯст медорад.', 'Моей сестре десять лет. Она любит книги.'),
      ln('My brothers are twins. They are always hungry!', 'Бародаронам дугоник ҳастанд. Онҳо ҳамеша гуруснаанд!', 'Мои братья — близнецы. Они всегда голодные!'),
      ln('My grandmother lives with us too.', 'Бибиям ҳам бо мо зиндагӣ мекунад.', 'Бабушка тоже живёт с нами.'),
      ln('Every evening we eat dinner together.', 'Ҳар бегоҳ мо якҷоя хӯроки шом мехӯрем.', 'Каждый вечер мы ужинаем вместе.'),
      ln('Bars, can you bring the bread, please?', 'Барс, лутфан нонро оварда метавонӣ?', 'Барс, принеси, пожалуйста, хлеб.', MUM),
      ln('Of course, Mum!', 'Албатта, оча!', 'Конечно, мама!', BARS),
      qz('How many brothers does Bars have?', 'Барс чанд бародар дорад?', 'Сколько братьев у Барса?', ['two', 'one', 'three']),
      ln('I love my big, noisy family.', 'Ман оилаи калон ва пурғавғоямро дӯст медорам.', 'Я люблю свою большую шумную семью.'),
    ],
  },
  {
    id: 's-bazaar',
    level: 'A1',
    colors: ['#fecaca', '#e11d48'],
    props: '🍉 🍇 🧺',
    title: l('Дар бозор', 'На базаре'),
    steps: [
      ln('It is Saturday morning.', 'Субҳи шанбе аст.', 'Субботнее утро.'),
      ln('Mum and I go to the bazaar.', 'Ман ва модарам ба бозор меравем.', 'Мы с мамой идём на базар.'),
      ln('The bazaar is big and very busy.', 'Бозор калон ва хеле серодам аст.', 'Базар большой и очень людный.'),
      ln('There are melons, grapes and fresh bread.', 'Дар он ҷо харбуза, ангур ва нони тоза ҳаст.', 'Там есть дыни, виноград и свежий хлеб.'),
      ln('Good morning! How much are these melons?', 'Субҳ ба хайр! Ин харбузаҳо чанд пул?', 'Доброе утро! Сколько стоят эти дыни?', MUM),
      ln('Fifteen somoni each. They are very sweet!', 'Ҳар кадомаш понздаҳ сомонӣ. Хеле ширинанд!', 'Пятнадцать сомони за штуку. Очень сладкие!', SELLER),
      qz('How much is one melon?', 'Як харбуза чанд пул аст?', 'Сколько стоит одна дыня?', ['fifteen somoni', 'fifty somoni', 'five somoni']),
      ln('That is too expensive. Ten somoni?', 'Ин хеле гарон аст. Даҳ сомонӣ чӣ?', 'Это слишком дорого. Десять сомони?', MUM),
      ln('Twelve, and I give you some grapes for free.', 'Дувоздаҳ, ва ман ба шумо каме ангур ройгон медиҳам.', 'Двенадцать, и я дам вам немного винограда бесплатно.', SELLER),
      ln('OK, deal! Two melons, please.', 'Хуб, розӣ! Ду харбуза, лутфан.', 'Хорошо, договорились! Две дыни, пожалуйста.', MUM),
      ln('I carry the bag. It is very heavy!', 'Ман халтаро мебарам. Хеле вазнин аст!', 'Я несу сумку. Она очень тяжёлая!'),
      qz('What does the seller give for free?', 'Фурӯшанда чиро ройгон медиҳад?', 'Что продавец даёт бесплатно?', ['grapes', 'bread', 'a bag']),
      ln('At home we eat the melon together. It is delicious!', 'Дар хона мо харбузаро якҷоя мехӯрем. Хеле болаззат аст!', 'Дома мы вместе едим дыню. Очень вкусно!'),
    ],
  },
  {
    id: 's-day',
    level: 'A1',
    colors: ['#ddd6fe', '#7c3aed'],
    props: '⏰ 🎒 📚',
    title: l('Як рӯзи Барс', 'Один день Барса'),
    steps: [
      ln('I wake up at seven o\'clock.', 'Ман соати ҳафт бедор мешавам.', 'Я просыпаюсь в семь часов.'),
      ln('I wash my face and brush my teeth.', 'Рӯямро мешӯям ва дандонҳоямро тоза мекунам.', 'Я умываюсь и чищу зубы.'),
      ln('For breakfast I have bread, cheese and green tea.', 'Барои наҳорӣ нон, панир ва чойи кабуд мехӯрам.', 'На завтрак у меня хлеб, сыр и зелёный чай.'),
      ln('Then I walk to school with my friend Daler.', 'Баъд бо дӯстам Далер пиёда ба мактаб меравам.', 'Потом я иду в школу с другом Далером.'),
      qz('Who does Bars walk to school with?', 'Барс бо кӣ ба мактаб меравад?', 'С кем Барс идёт в школу?', ['Daler', 'his mother', 'his sister']),
      ln('Our first lesson is English. I like it a lot.', 'Дарси аввали мо англисӣ аст. Ман онро хеле дӯст медорам.', 'Наш первый урок — английский. Он мне очень нравится.'),
      ln('At one o\'clock school finishes.', 'Соати як дарсҳо тамом мешаванд.', 'В час уроки заканчиваются.'),
      ln('After lunch I do my homework.', 'Пас аз хӯроки пешин кори хонагиамро иҷро мекунам.', 'После обеда я делаю домашнее задание.'),
      ln('In the afternoon I play football in the yard.', 'Баъд аз нисфирӯзӣ дар ҳавлӣ футбол бозӣ мекунам.', 'Днём я играю в футбол во дворе.'),
      qz('What does Bars do after lunch?', 'Барс пас аз хӯроки пешин чӣ кор мекунад?', 'Что Барс делает после обеда?', ['his homework', 'his breakfast', 'English lessons']),
      ln('In the evening I read a book or watch a film.', 'Бегоҳ китоб мехонам ё филм тамошо мекунам.', 'Вечером я читаю книгу или смотрю фильм.'),
      ln('I go to bed at ten. Good night!', 'Соати даҳ хоб меравам. Шаб ба хайр!', 'Я ложусь спать в десять. Спокойной ночи!'),
    ],
  },
  {
    id: 's-navruz',
    level: 'A2',
    colors: ['#bbf7d0', '#16a34a'],
    props: '🌷 🌾 🍲',
    title: l('Наврӯз дар хонаи бибӣ', 'Навруз у бабушки'),
    steps: [
      ln('Last March we celebrated Navruz at my grandmother\'s house.', 'Моҳи марти гузашта мо Наврӯзро дар хонаи бибиам ҷашн гирифтем.', 'В марте мы праздновали Навруз в доме бабушки.'),
      ln('She lives in a village near Panjakent.', 'Ӯ дар деҳае дар наздикии Панҷакент зиндагӣ мекунад.', 'Она живёт в деревне возле Пенджикента.'),
      ln('When we arrived, the whole family was already there.', 'Вақте мо расидем, тамоми оила аллакай он ҷо буд.', 'Когда мы приехали, вся семья уже была там.'),
      ln('The women were cooking sumalak in a huge pot.', 'Занон дар деги азим суманак мепухтанд.', 'Женщины варили сумаляк в огромном котле.'),
      qz('What were the women cooking?', 'Занон чӣ мепухтанд?', 'Что варили женщины?', ['sumalak', 'plov', 'soup']),
      ln('Sumalak is cooked all night, and people sing songs around it.', 'Суманак тамоми шаб пухта мешавад ва мардум дар атрофаш суруд мехонанд.', 'Сумаляк варят всю ночь, и вокруг него поют песни.'),
      ln('Bars, come and stir the pot. Make a wish!', 'Барс, биё дегро кофла кун. Орзу кун!', 'Барс, иди помешай котёл. Загадай желание!', GRANNY),
      ln('What did you wish for, Granny?', 'Бибиҷон, шумо чӣ орзу кардед?', 'А что ты загадала, бабушка?', BARS),
      ln('I wished for health and a good harvest for everyone.', 'Ман барои ҳама саломатӣ ва ҳосили хуб орзу кардам.', 'Я пожелала всем здоровья и хорошего урожая.', GRANNY),
      ln('In the morning the sumalak was ready. It was sweet and brown.', 'Субҳ суманак тайёр шуд. Ширин ва қаҳваранг буд.', 'Утром сумаляк был готов. Он был сладким и коричневым.'),
      qz('What did Granny wish for?', 'Бибӣ чӣ орзу кард?', 'Что пожелала бабушка?', ['health and a good harvest', 'a new house', 'a lot of money']),
      ln('After breakfast we visited our neighbours and gave them sumalak.', 'Пас аз наҳорӣ мо ба назди ҳамсояҳо рафтем ва ба онҳо суманак додем.', 'После завтрака мы навестили соседей и угостили их сумаляком.'),
      ln('Navruz is the beginning of spring and a new year.', 'Наврӯз оғози баҳор ва соли нав аст.', 'Навруз — начало весны и нового года.'),
      ln('For me, it is the warmest holiday of all.', 'Барои ман, ин гармтарин ҷашн аст.', 'Для меня это самый тёплый праздник.'),
    ],
  },
  {
    id: 's-lake',
    level: 'A2',
    colors: ['#a5f3fc', '#0e7490'],
    props: '🏞️ ⛺ 🔥',
    title: l('Сафар ба Искандаркӯл', 'Поездка на Искандеркуль'),
    steps: [
      ln('Last summer my friends and I went camping at Iskanderkul.', 'Тобистони гузашта ман бо дӯстонам ба Искандаркӯл барои истироҳат дар хайма рафтем.', 'Прошлым летом мы с друзьями ездили в поход на Искандеркуль.'),
      ln('The road was long and full of bends, and Daler felt sick.', 'Роҳ дароз ва пурпечутоб буд ва Далер дилбеҳузур шуд.', 'Дорога была длинной и извилистой, и Далера укачало.'),
      ln('But when we saw the lake, we forgot about the journey.', 'Аммо вақте кӯлро дидем, сафарро фаромӯш кардем.', 'Но когда мы увидели озеро, мы забыли о дороге.'),
      ln('The water was bright blue and the mountains were all around it.', 'Об кабуди равшан буд ва кӯҳҳо гирдогирдашро иҳота карда буданд.', 'Вода была ярко-голубой, а вокруг стояли горы.'),
      qz('Why did Daler feel sick?', 'Чаро Далер дилбеҳузур шуд?', 'Почему Далеру стало плохо?', ['the road had many bends', 'he ate too much', 'the water was cold']),
      ln('We put up our tents near the water.', 'Мо хаймаҳоямонро дар наздикии об задем.', 'Мы поставили палатки у воды.'),
      ln('In the afternoon we walked to the waterfall.', 'Баъд аз нисфирӯзӣ мо пиёда то шаршара рафтем.', 'Днём мы дошли пешком до водопада.'),
      ln('Then the sky became dark, and it started to rain.', 'Баъд осмон торик шуд ва борон сар шуд.', 'Потом небо потемнело и пошёл дождь.'),
      ln('We ran back to our tents, but we were already wet.', 'Мо ба хаймаҳо давида баргаштем, аммо аллакай тар шуда будем.', 'Мы побежали к палаткам, но уже промокли.'),
      ln('After an hour the rain stopped and we made a fire.', 'Пас аз як соат борон бас шуд ва мо гулхан афрӯхтем.', 'Через час дождь кончился, и мы развели костёр.'),
      qz('What did they do after the rain?', 'Онҳо пас аз борон чӣ кор карданд?', 'Что они сделали после дождя?', ['they made a fire', 'they went home', 'they swam in the lake']),
      ln('We cooked potatoes and told funny stories until midnight.', 'Мо картошка пухтем ва то нимашаб ҳикояҳои хандаовар гуфтем.', 'Мы пекли картошку и до полуночи рассказывали смешные истории.'),
      ln('The stars above the lake were the brightest I have ever seen.', 'Ситораҳои болои кӯл равшантарин ситораҳое буданд, ки ман дидаам.', 'Звёзды над озером были самыми яркими, что я видел.'),
    ],
  },
  {
    id: 's-phone',
    level: 'A2',
    colors: ['#fef08a', '#ca8a04'],
    props: '📱 🚌 🔎',
    title: l('Телефони гумшуда', 'Потерянный телефон'),
    steps: [
      ln('On Monday I took the bus to the city centre.', 'Душанбе ман бо автобус ба маркази шаҳр рафтам.', 'В понедельник я поехал на автобусе в центр города.'),
      ln('I was listening to music and looking out of the window.', 'Ман мусиқӣ гӯш мекардам ва аз тиреза ба берун менигаристам.', 'Я слушал музыку и смотрел в окно.'),
      ln('When I got off the bus, I put my hand in my pocket.', 'Вақте аз автобус фуромадам, дастамро ба кисаам андохтам.', 'Когда я вышел из автобуса, я сунул руку в карман.'),
      ln('My phone wasn\'t there!', 'Телефонам он ҷо набуд!', 'Телефона там не было!'),
      qz('Where was Bars going?', 'Барс ба куҷо мерафт?', 'Куда ехал Барс?', ['to the city centre', 'to school', 'to the airport']),
      ln('I felt terrible. All my photos were on that phone.', 'Ҳолам бад шуд. Ҳамаи аксҳоям дар он телефон буданд.', 'Мне стало плохо. Все мои фото были в том телефоне.'),
      ln('I borrowed a phone from a woman and called my number.', 'Аз як зан телефон гирифтам ва ба рақами худам занг задам.', 'Я одолжил телефон у женщины и позвонил на свой номер.'),
      ln('Hello? Is this your phone? You left it on my bus.', 'Алло? Ин телефони шумост? Шумо онро дар автобуси ман фаромӯш кардед.', 'Алло? Это ваш телефон? Вы оставили его в моём автобусе.', DRIVER),
      ln('Yes! Thank you so much! Where can I get it?', 'Ҳа! Ташаккури зиёд! Онро аз куҷо гирам?', 'Да! Большое спасибо! Где я могу его забрать?', BARS),
      ln('Wait at the next stop. I will be there in ten minutes.', 'Дар истгоҳи навбатӣ интизор шавед. Пас аз даҳ дақиқа он ҷо мешавам.', 'Подождите на следующей остановке. Я буду там через десять минут.', DRIVER),
      qz('Who found the phone?', 'Телефонро кӣ ёфт?', 'Кто нашёл телефон?', ['the bus driver', 'a police officer', 'a woman']),
      ln('Ten minutes later the driver gave me my phone.', 'Пас аз даҳ дақиқа ронанда телефонамро ба ман дод.', 'Через десять минут водитель отдал мне телефон.'),
      ln('I wanted to give him some money, but he only smiled.', 'Мехостам ба ӯ каме пул диҳам, аммо ӯ танҳо табассум кард.', 'Я хотел дать ему денег, но он только улыбнулся.'),
      ln('There are still many good people in the world.', 'Дар ҷаҳон ҳоло ҳам одамони хуб зиёданд.', 'В мире ещё много хороших людей.'),
    ],
  },
  {
    id: 's-job',
    level: 'B1',
    colors: ['#c7d2fe', '#4338ca'],
    props: '💼 💻 ☕',
    title: l('Рӯзи аввал дар кори нав', 'Первый день на новой работе'),
    steps: [
      ln('I had been looking for a job for six months when the call finally came.', 'Шаш моҳ буд, ки кор меҷустам, ки ниҳоят занг заданд.', 'Я полгода искал работу, когда наконец раздался звонок.'),
      ln('A small IT company in Dushanbe wanted me to start on Monday.', 'Як ширкати хурди технологияҳои иттилоотӣ дар Душанбе мехост, ки ман аз душанбе оғоз кунам.', 'Небольшая айти-компания в Душанбе хотела, чтобы я вышел в понедельник.'),
      ln('I was so nervous that I couldn\'t sleep the night before.', 'Чунон ҳаяҷон доштам, ки шаби пеш хоб карда натавонистам.', 'Я так волновался, что не мог уснуть накануне.'),
      ln('I arrived twenty minutes early, wearing my best shirt.', 'Бо беҳтарин куртаам бист дақиқа барвақт расидам.', 'Я пришёл на двадцать минут раньше в своей лучшей рубашке.'),
      qz('Why couldn\'t Bars sleep?', 'Чаро Барс хоб карда натавонист?', 'Почему Барс не мог уснуть?', ['he was nervous', 'he was ill', 'it was too noisy']),
      ln('Welcome to the team! Let me show you around.', 'Ба даста хуш омадед! Биёед, ҳама ҷоро нишонатон диҳам.', 'Добро пожаловать в команду! Давайте я всё покажу.', BOSS),
      ln('She introduced me to everyone, but I forgot most of the names at once.', 'Ӯ маро бо ҳама шинос кард, аммо ман аксари номҳоро фавран фаромӯш кардам.', 'Она познакомила меня со всеми, но я сразу забыл большинство имён.'),
      ln('My first task was to fix a bug on the company website.', 'Вазифаи аввалини ман ислоҳи хато дар сомонаи ширкат буд.', 'Моей первой задачей было исправить ошибку на сайте компании.'),
      ln('It took me three hours, and I had to ask for help twice.', 'Се соат вақт гирифт ва ду бор маҷбур шудам кӯмак пурсам.', 'Это заняло три часа, и мне пришлось дважды просить помощи.'),
      ln('Don\'t worry about asking questions. Everyone does it here.', 'Аз пурсидани савол наҳаросед. Дар ин ҷо ҳама мепурсанд.', 'Не бойтесь задавать вопросы. Здесь все так делают.', BOSS),
      qz('What was Bars\'s first task?', 'Вазифаи аввали Барс чӣ буд?', 'Какой была первая задача Барса?', ['to fix a bug on the website', 'to make coffee', 'to write a report']),
      ln('At lunch my colleagues took me to a café and paid for my meal.', 'Вақти хӯроки пешин ҳамкоронам маро ба қаҳвахона бурданд ва пули хӯрокамро доданд.', 'В обед коллеги повели меня в кафе и заплатили за мой обед.'),
      ln('By the evening I was exhausted, but I felt proud of myself.', 'То бегоҳ хеле хаста шудам, аммо аз худам ифтихор доштам.', 'К вечеру я был без сил, но гордился собой.'),
      ln('If I had given up after the first rejections, I would never have got here.', 'Агар пас аз радҳои аввал даст мекашидам, ҳеҷ гоҳ ба ин ҷо намерасидам.', 'Если бы я сдался после первых отказов, я бы никогда сюда не попал.'),
    ],
  },
  {
    id: 's-letter',
    level: 'B1',
    colors: ['#fbcfe8', '#be185d'],
    props: '✉️ 🚆 ❄️',
    title: l('Мактуб аз Маскав', 'Письмо из Москвы'),
    steps: [
      ln('Dear Bars, I hope you and the family are well.', 'Барси азиз, умедворам, ки ту ва оила саломат ҳастед.', 'Дорогой Барс, надеюсь, у тебя и у семьи всё хорошо.'),
      ln('It has been almost a year since I left home, and I miss you all every day.', 'Қариб як сол аст, ки аз хона рафтаам ва ҳар рӯз ҳамаатонро пазмон мешавам.', 'Прошёл почти год с тех пор, как я уехал, и я скучаю по вам каждый день.'),
      ln('Life in Moscow is harder than I expected.', 'Ҳаёт дар Маскав аз он ки интизор будам, душвортар аст.', 'Жизнь в Москве оказалась тяжелее, чем я ожидал.'),
      ln('I work on a building site from eight in the morning until seven in the evening.', 'Ман дар сохтмон аз соати ҳашти субҳ то ҳафти бегоҳ кор мекунам.', 'Я работаю на стройке с восьми утра до семи вечера.'),
      qz('Where does Bars\'s brother work?', 'Бародари Барс дар куҷо кор мекунад?', 'Где работает брат Барса?', ['on a building site', 'in a restaurant', 'in a bank']),
      ln('The winter here is long and dark, and the snow is grey, not white like in the Pamirs.', 'Зимистони ин ҷо дароз ва торик аст ва барф хокистарранг аст, на сафед мисли Помир.', 'Зима здесь долгая и тёмная, а снег серый, не белый, как на Памире.'),
      ln('But I am learning a lot, and my Russian has improved a lot.', 'Аммо ман бисёр чиз меомӯзам ва русиам хеле беҳтар шудааст.', 'Но я многому учусь, и мой русский стал гораздо лучше.'),
      ln('I have also started an evening course in English, because I want a better job one day.', 'Инчунин ба курси шабонаи англисӣ дохил шудам, зеро мехоҳам рӯзе кори беҳтар дошта бошам.', 'Ещё я пошёл на вечерние курсы английского, потому что хочу однажды найти работу получше.'),
      qz('Why is he learning English?', 'Чаро ӯ англисӣ меомӯзад?', 'Зачем он учит английский?', ['he wants a better job', 'his boss told him to', 'he is bored']),
      ln('Please tell Mum not to worry. I eat well and I send money every month.', 'Лутфан ба оча гӯй, ки ғам нахӯрад. Ман хуб хӯрок мехӯрам ва ҳар моҳ пул мефиристам.', 'Пожалуйста, скажи маме, чтобы не волновалась. Я хорошо питаюсь и каждый месяц присылаю деньги.'),
      ln('Study hard at school. Your education is the best thing our family can have.', 'Дар мактаб хуб хон. Таҳсили ту беҳтарин чизест, ки оилаи мо дошта метавонад.', 'Хорошо учись в школе. Твоё образование — лучшее, что может быть у нашей семьи.'),
      ln('I am planning to come home in June, in time for your birthday.', 'Ман нақша дорам моҳи июн, дар вақти зодрӯзат, ба хона биёям.', 'Я планирую приехать домой в июне, как раз к твоему дню рождения.'),
      qz('When is he coming home?', 'Ӯ кай ба хона меояд?', 'Когда он приедет домой?', ['in June', 'in December', 'next week']),
      ln('With love, your brother Firuz.', 'Бо муҳаббат, бародарат Фирӯз.', 'С любовью, твой брат Фируз.'),
    ],
  },
  {
    id: 's-storm',
    level: 'B1',
    colors: ['#e2e8f0', '#334155'],
    props: '🌨️ 🚙 ⛰️',
    title: l('Тӯфони барф дар ағба', 'Метель на перевале'),
    steps: [
      ln('In January my uncle and I were driving from Khujand to Dushanbe over the Shahristan Pass.', 'Моҳи январ ман бо тағоям аз Хуҷанд ба Душанбе аз ағбаи Шаҳристон мерафтем.', 'В январе мы с дядей ехали из Худжанда в Душанбе через Шахристанский перевал.'),
      ln('The weather forecast had warned about snow, but we decided to go anyway.', 'Пешгӯии обу ҳаво дар бораи барф огоҳ карда буд, аммо мо ба ҳар ҳол рафтанро қарор додем.', 'Прогноз предупреждал о снеге, но мы всё равно решили ехать.'),
      ln('Near the top, the wind suddenly grew stronger and we could hardly see the road.', 'Дар наздикии қулла шамол ногаҳон шиддат гирифт ва мо роҳро базӯр медидем.', 'Ближе к вершине ветер вдруг усилился, и мы почти не видели дороги.'),
      ln('Then the car in front of us slid off the road and stopped in the snow.', 'Баъд мошини пеши мо аз роҳ лағжида баромад ва дар барф истод.', 'Потом машина перед нами съехала с дороги и застряла в снегу.'),
      qz('What had the weather forecast warned about?', 'Пешгӯии обу ҳаво дар бораи чӣ огоҳ карда буд?', 'О чём предупреждал прогноз погоды?', ['snow', 'rain', 'strong heat']),
      ln('My uncle stopped immediately and we ran to help.', 'Тағоям фавран истод ва мо барои кӯмак давидем.', 'Дядя сразу остановился, и мы побежали помогать.'),
      ln('Inside there was a young couple with a baby. They were frightened but not hurt.', 'Дар дарун ҷуфти ҷавон бо кӯдак буданд. Онҳо тарсида буданд, аммо осеб надида буданд.', 'Внутри была молодая пара с малышом. Они были напуганы, но не пострадали.'),
      ln('We tried to push their car, but the wheels just kept spinning.', 'Мо кӯшиш кардем мошинашонро тела диҳем, аммо чархҳо фақат чарх мезаданд.', 'Мы пытались толкать их машину, но колёса только буксовали.'),
      ln('Get in our car, it\'s warm. We\'ll call the rescue service.', 'Ба мошини мо шинед, гарм аст. Мо ба хадамоти наҷот занг мезанем.', 'Садитесь в нашу машину, там тепло. Мы позвоним в спасательную службу.', l('Тағо', 'Дядя')),
      qz('Who was in the other car?', 'Дар мошини дигар кӣ буд?', 'Кто был в другой машине?', ['a young couple with a baby', 'two old men', 'a bus driver']),
      ln('We waited for two hours, sharing our bread and tea with them.', 'Мо ду соат интизор шудем ва нону чойи худро бо онҳо тақсим кардем.', 'Мы ждали два часа и делились с ними хлебом и чаем.'),
      ln('At last a snowplough arrived and pulled their car back onto the road.', 'Ниҳоят мошини барфрӯб омад ва мошини онҳоро ба роҳ кашида баровард.', 'Наконец приехал снегоочиститель и вытащил их машину на дорогу.'),
      ln('Since that day I have never travelled in winter without checking the weather twice.', 'Аз он рӯз инҷониб ман ҳеҷ гоҳ дар зимистон бе ду бор санҷидани обу ҳаво сафар накардаам.', 'С того дня я никогда не езжу зимой, не проверив погоду дважды.'),
      ln('And we still send each other greetings every Navruz.', 'Ва мо ҳоло ҳам ҳар Наврӯз ба ҳамдигар табрик мефиристем.', 'И мы до сих пор каждый Навруз поздравляем друг друга.'),
    ],
  },
]

/** Every English story: four per level up to B1, three for B2 and C1. The first of each level is free. */
export const STORIES: Story[] = [...BASE, ...STORIES_B]
