import type { L, Lesson } from '../types'

const l = (tg: string, ru: string): L => ({ tg, ru })
const YES = 'Yes'
const NO = 'No'

/**
 * One reading lesson per unit, added after its last lesson. Each text uses
 * the words and grammar of that unit and the ones before it.
 */
export const READING: Record<string, Lesson> = {
  u1: {
    id: 'u1r',
    read: true,
    title: l('Хониш: Салом, ман Алӣ', 'Чтение: Привет, я Али'),
    ex: [
      {
        k: 'read',
        title: 'Hello!',
        text: 'Hello! My name is Ali. I am a student. I am from Tajikistan, and I live in Khujand. My friend is Nigina. She is from Russia. She is a teacher.',
        tr: l(
          'Салом! Номи ман Алӣ. Ман донишҷӯ ҳастам. Ман аз Тоҷикистон ҳастам ва дар Хуҷанд зиндагӣ мекунам. Дӯсти ман Нигина аст. Ӯ аз Русия аст. Ӯ муаллим аст.',
          'Привет! Меня зовут Али. Я студент. Я из Таджикистана и живу в Худжанде. Моя подруга — Нигина. Она из России. Она учитель.',
        ),
        qs: [
          { q: 'Where is Ali from?', qtr: l('Алӣ аз куҷост?', 'Откуда Али?'), opts: ['Russia', 'Tajikistan', 'Moscow'], ans: 1 },
          { q: 'Where does Ali live?', qtr: l('Алӣ дар куҷо зиндагӣ мекунад?', 'Где живёт Али?'), opts: ['Khujand', 'Dushanbe', 'Moscow'], ans: 0 },
          { q: 'Nigina is a…', qtr: l('Нигина кист?', 'Кто Нигина?'), opts: ['student', 'teacher', 'friend from Khujand'], ans: 1 },
        ],
      },
      { k: 'build', q: l('Ӯ (зан) аз Русия аст.', 'Она из России.'), ans: 'She is from Russia', extra: ['he', 'in', 'am'] },
      { k: 'listen', ans: 'My friend is Nigina', extra: ['she', 'from', 'am'], tr: l('Дӯсти ман Нигина аст', 'Моя подруга — Нигина') },
      { k: 'speak', en: 'My name is Ali. I am a student.', tr: l('Номи ман Алӣ. Ман донишҷӯ ҳастам.', 'Меня зовут Али. Я студент.') },
    ],
  },
  u2: {
    id: 'u2r',
    read: true,
    title: l('Хониш: Оилаи ман', 'Чтение: Моя семья'),
    ex: [
      {
        k: 'read',
        title: 'My family',
        text: 'This is my family. We have a big family. I have a mother, a father, two brothers and a sister. My mother is a teacher. My sister is a student. My brothers are young. My grandfather is old, but he is very happy.',
        tr: l(
          'Ин оилаи ман аст. Мо оилаи калон дорем. Ман модар, падар, ду бародар ва як хоҳар дорам. Модари ман муаллим аст. Хоҳари ман донишҷӯ аст. Бародарони ман ҷавонанд. Бобои ман пир аст, аммо ӯ хеле хушбахт аст.',
          'Это моя семья. У нас большая семья. У меня есть мама, папа, два брата и сестра. Моя мама — учитель. Моя сестра — студентка. Мои братья молодые. Мой дедушка старый, но он очень счастливый.',
        ),
        qs: [
          { q: 'How many brothers?', qtr: l('Чанд бародар?', 'Сколько братьев?'), opts: ['one', 'two', 'three'], ans: 1 },
          { q: 'Who is a teacher?', qtr: l('Кӣ муаллим аст?', 'Кто учитель?'), opts: ['the mother', 'the sister', 'the grandfather'], ans: 0 },
          { q: 'The grandfather is…', qtr: l('Бобо чӣ гуна аст?', 'Дедушка…'), opts: ['young', 'small', 'old'], ans: 2 },
        ],
      },
      { k: 'build', q: l('Хоҳари ман донишҷӯ аст.', 'Моя сестра — студентка.'), ans: 'My sister is a student', extra: ['are', 'brother', 'an'] },
      { k: 'listen', ans: 'We have a big family', extra: ['has', 'small', 'are'], tr: l('Мо оилаи калон дорем', 'У нас большая семья') },
      { k: 'speak', en: 'This is my family.', tr: l('Ин оилаи ман аст.', 'Это моя семья.') },
    ],
  },
  u3: {
    id: 'u3r',
    read: true,
    title: l('Хониш: Дар қаҳвахона', 'Чтение: В кафе'),
    ex: [
      {
        k: 'read',
        title: 'At the café',
        text: "Anna and Ali are at a café. Anna likes coffee, but Ali doesn't like coffee. He likes tea. Anna says, \"Can I have a coffee and a tea, please?\" They eat bread and eggs for breakfast. It is ten somoni.",
        tr: l(
          'Анна ва Алӣ дар қаҳвахона ҳастанд. Анна қаҳваро дӯст медорад, аммо Алӣ қаҳваро дӯст намедорад. Ӯ чойро дӯст медорад. Анна мегӯяд: «Як қаҳва ва як чой гирифта метавонам, лутфан?» Онҳо ба наҳорӣ нон ва тухм мехӯранд. Ин даҳ сомонӣ аст.',
          'Анна и Али в кафе. Анна любит кофе, а Али не любит кофе. Он любит чай. Анна говорит: «Можно мне кофе и чай, пожалуйста?» На завтрак они едят хлеб и яйца. Это стоит десять сомони.',
        ),
        qs: [
          { q: 'What does Ali like?', qtr: l('Алӣ чиро дӯст медорад?', 'Что любит Али?'), opts: ['coffee', 'tea', 'milk'], ans: 1 },
          { q: 'What do they eat?', qtr: l('Онҳо чӣ мехӯранд?', 'Что они едят?'), opts: ['meat and apples', 'bread and eggs', 'bread and meat'], ans: 1 },
          { q: 'How much is it?', qtr: l('Ин чанд пул аст?', 'Сколько это стоит?'), opts: ['ten somoni', 'two somoni', 'five somoni'], ans: 0 },
        ],
      },
      { k: 'build', q: l('Ӯ (мард) чойро дӯст медорад.', 'Он любит чай.'), ans: 'He likes tea', extra: ['like', 'she', 'is'] },
      { k: 'listen', ans: "Ali doesn't like coffee", extra: ["don't", 'likes', 'tea'], tr: l('Алӣ қаҳваро дӯст намедорад', 'Али не любит кофе') },
      { k: 'speak', en: 'Can I have a coffee and a tea, please?', tr: l('Як қаҳва ва як чой гирифта метавонам, лутфан?', 'Можно мне кофе и чай, пожалуйста?') },
    ],
  },
  u4: {
    id: 'u4r',
    read: true,
    title: l('Хониш: Рӯзи Фаррух', 'Чтение: День Фарруха'),
    ex: [
      {
        k: 'read',
        title: 'My day',
        text: "My name is Farrukh. I get up at seven o'clock every day. I eat breakfast and go to work at eight. I work from Monday to Friday. I go to bed at eleven. On Saturday and Sunday I don't work. I get up at ten!",
        tr: l(
          'Номи ман Фаррух аст. Ман ҳар рӯз соати ҳафт аз хоб мехезам. Ман наҳорӣ мехӯрам ва соати ҳашт ба кор меравам. Ман аз душанбе то ҷумъа кор мекунам. Соати ёздаҳ хоб меравам. Рӯзҳои шанбе ва якшанбе кор намекунам. Соати даҳ аз хоб мехезам!',
          'Меня зовут Фаррух. Каждый день я встаю в семь часов. Я завтракаю и в восемь иду на работу. Я работаю с понедельника по пятницу. Ложусь спать в одиннадцать. В субботу и воскресенье я не работаю. Встаю в десять!',
        ),
        qs: [
          { q: 'When does Farrukh get up on Monday?', qtr: l('Фаррух рӯзи душанбе соати чанд мехезад?', 'Во сколько Фаррух встаёт в понедельник?'), opts: ["at seven o'clock", "at eight o'clock", "at ten o'clock"], ans: 0 },
          { q: 'Does he work on Sunday?', qtr: l('Ӯ рӯзи якшанбе кор мекунад?', 'Он работает в воскресенье?'), opts: ['Yes, he does.', "No, he doesn't."], ans: 1 },
          { q: 'When does he go to bed?', qtr: l('Ӯ соати чанд хоб меравад?', 'Во сколько он ложится спать?'), opts: ['at ten', 'at eleven', 'at seven'], ans: 1 },
        ],
      },
      { k: 'build', q: l('Ӯ соати ҳашт ба кор меравад.', 'Он идёт на работу в восемь.'), ans: 'He goes to work at eight', extra: ['go', 'on', 'school'] },
      { k: 'listen', ans: 'I go to bed at eleven', extra: ['goes', 'on', 'get'], tr: l('Ман соати ёздаҳ хоб меравам', 'Я ложусь спать в одиннадцать') },
      { k: 'speak', en: "I get up at seven o'clock every day.", tr: l('Ман ҳар рӯз соати ҳафт аз хоб мехезам.', 'Каждый день я встаю в семь часов.') },
    ],
  },
  u5: {
    id: 'u5r',
    read: true,
    title: l('Хониш: Шаҳраки ман', 'Чтение: Мой город'),
    ex: [
      {
        k: 'read',
        title: 'My town',
        text: "I live in a small town. There is a school, a hospital and a big park. There are two shops near my house. The bank is next to the park. There isn't a train station here. I go to work by bus, but my brother goes on foot.",
        tr: l(
          'Ман дар як шаҳраки хурд зиндагӣ мекунам. Дар ин ҷо мактаб, беморхона ва боғи калон ҳаст. Дар наздикии хонаи ман ду мағоза ҳаст. Бонк дар паҳлӯи боғ аст. Дар ин ҷо истгоҳи қатора нест. Ман бо автобус ба кор меравам, аммо бародарам пиёда меравад.',
          'Я живу в маленьком городе. Здесь есть школа, больница и большой парк. Рядом с моим домом два магазина. Банк рядом с парком. Железнодорожного вокзала здесь нет. Я езжу на работу на автобусе, а мой брат ходит пешком.',
        ),
        qs: [
          { q: 'How many shops are near the house?', qtr: l('Дар наздикии хона чанд мағоза ҳаст?', 'Сколько магазинов рядом с домом?'), opts: ['one', 'two', 'three'], ans: 1 },
          { q: 'Where is the bank?', qtr: l('Бонк дар куҷост?', 'Где банк?'), opts: ['next to the park', 'next to the school', 'near the station'], ans: 0 },
          { q: 'How does the brother go to work?', qtr: l('Бародар чӣ тавр ба кор меравад?', 'Как брат добирается до работы?'), opts: ['by bus', 'by taxi', 'on foot'], ans: 2 },
        ],
      },
      { k: 'build', q: l('Бонк дар паҳлӯи боғ аст.', 'Банк рядом с парком.'), ans: 'The bank is next to the park', extra: ['on', 'a', 'are'] },
      { k: 'listen', ans: 'There are two shops near my house', extra: ['is', 'a', 'bank'], tr: l('Дар наздикии хонаи ман ду мағоза ҳаст', 'Рядом с моим домом два магазина') },
      { k: 'speak', en: 'I live in a small town.', tr: l('Ман дар як шаҳраки хурд зиндагӣ мекунам.', 'Я живу в маленьком городе.') },
    ],
  },
  u6: {
    id: 'u6r',
    read: true,
    title: l('Хониш: Сара дар мағоза', 'Чтение: Сара в магазине'),
    ex: [
      {
        k: 'read',
        title: 'At the shop',
        text: "Man: Can I help you?\nSara: Yes, I'm looking for a dress.\nMan: What colour?\nSara: Blue, please. How much is this dress?\nMan: It's fifty somoni.\nSara: That's expensive! Do you have a cheap dress?\nMan: This red dress is twenty somoni.\nSara: Can I try it on? … It's nice. I'll take it!",
        tr: l(
          'Мард: Ба шумо ёрӣ диҳам?\nСара: Ҳа, ман либоси занона меҷӯям.\nМард: Чӣ ранг?\nСара: Кабуд, лутфан. Ин либос чанд пул аст?\nМард: Панҷоҳ сомонӣ.\nСара: Ин гарон аст! Либоси арзон доред?\nМард: Ин либоси сурх бист сомонӣ аст.\nСара: Пӯшида бинам? … Хуб аст. Инро мегирам!',
          'Мужчина: Чем могу помочь?\nСара: Да, я ищу платье.\nМужчина: Какого цвета?\nСара: Синее, пожалуйста. Сколько стоит это платье?\nМужчина: Пятьдесят сомони.\nСара: Это дорого! У вас есть недорогое платье?\nМужчина: Это красное платье стоит двадцать сомони.\nСара: Можно примерить? … Красиво. Я возьму его!',
        ),
        qs: [
          { q: 'What is Sara looking for?', qtr: l('Сара чӣ меҷӯяд?', 'Что ищет Сара?'), opts: ['a jacket', 'a dress', 'shoes'], ans: 1 },
          { q: 'How much is the blue dress?', qtr: l('Либоси кабуд чанд пул аст?', 'Сколько стоит синее платье?'), opts: ['twenty somoni', 'fifty somoni', 'ten somoni'], ans: 1 },
          { q: 'What colour is the dress Sara takes?', qtr: l('Сара либоси чӣ рангро мегирад?', 'Какого цвета платье, которое берёт Сара?'), opts: ['blue', 'red', 'black'], ans: 1 },
        ],
      },
      { k: 'build', q: l('Ин либос чанд пул аст?', 'Сколько стоит это платье?'), ans: 'How much is this dress', extra: ['are', 'these', 'many'] },
      { k: 'listen', ans: "That's expensive", extra: ['cheap', 'is', 'this'], tr: l('Ин гарон аст', 'Это дорого') },
      { k: 'speak', en: "Can I try it on? I'll take it!", tr: l('Пӯшида бинам? Инро мегирам!', 'Можно примерить? Я возьму!') },
    ],
  },
  u7: {
    id: 'u7r',
    read: true,
    title: l('Хониш: Хонаи ман', 'Чтение: Мой дом'),
    ex: [
      {
        k: 'read',
        title: 'My home',
        text: "My house is not big, but I like it. There are four rooms: a kitchen, a bathroom and two bedrooms. In the kitchen there is a table and four chairs. My bed is next to the window. My sister's room is small. Her shoes are under her bed, and her bag is on the table.",
        tr: l(
          'Хонаи ман калон нест, аммо ман онро дӯст медорам. Чор ҳуҷра ҳаст: ошхона, ҳаммом ва ду хонаи хоб. Дар ошхона як миз ва чор курсӣ ҳаст. Кати ман дар паҳлӯи тиреза аст. Ҳуҷраи хоҳарам хурд аст. Пойафзоли ӯ дар зери каташ аст ва сумкааш дар болои миз.',
          'Мой дом небольшой, но он мне нравится. В нём четыре комнаты: кухня, ванная и две спальни. На кухне стол и четыре стула. Моя кровать рядом с окном. Комната моей сестры маленькая. Её туфли под кроватью, а сумка на столе.',
        ),
        qs: [
          { q: 'How many bedrooms are there?', qtr: l('Чанд хонаи хоб ҳаст?', 'Сколько спален?'), opts: ['one', 'two', 'four'], ans: 1 },
          { q: 'Where is the bed?', qtr: l('Кат дар куҷост?', 'Где кровать?'), opts: ['next to the window', 'next to the door', 'in the kitchen'], ans: 0 },
          { q: "Where are the sister's shoes?", qtr: l('Пойафзоли хоҳар дар куҷост?', 'Где туфли сестры?'), opts: ['on the table', 'under the bed', 'in the kitchen'], ans: 1 },
        ],
      },
      { k: 'build', q: l('Кати ман дар паҳлӯи тиреза аст.', 'Моя кровать рядом с окном.'), ans: 'My bed is next to the window', extra: ['on', 'door', 'are'] },
      { k: 'listen', ans: 'There is a table and four chairs', extra: ['are', 'bed', 'three'], tr: l('Як миз ва чор курсӣ ҳаст', 'Есть стол и четыре стула') },
      { k: 'speak', en: 'My house is not big, but I like it.', tr: l('Хонаи ман калон нест, аммо ман онро дӯст медорам.', 'Мой дом небольшой, но он мне нравится.') },
    ],
  },
  u8: {
    id: 'u8r',
    read: true,
    title: l('Хониш: Далер', 'Чтение: Далер'),
    ex: [
      {
        k: 'read',
        title: 'Free time',
        text: "Daler is a student. He can speak three languages: Tajik, Russian and English. He can swim and play football, but he can't cook. In his free time he likes reading and listening to music. Now he is not reading. He is watching TV with his brother.",
        tr: l(
          'Далер донишҷӯ аст. Ӯ бо се забон гап зада метавонад: тоҷикӣ, русӣ ва англисӣ. Ӯ шино карда ва футбол бозӣ карда метавонад, аммо хӯрок пухта наметавонад. Дар вақти холӣ ӯ хондан ва мусиқӣ гӯш карданро дӯст медорад. Ҳоло ӯ китоб намехонад. Ӯ бо бародараш телевизор тамошо карда истодааст.',
          'Далер — студент. Он говорит на трёх языках: таджикском, русском и английском. Он умеет плавать и играть в футбол, но не умеет готовить. В свободное время он любит читать и слушать музыку. Сейчас он не читает. Он смотрит телевизор с братом.',
        ),
        qs: [
          { q: 'How many languages can Daler speak?', qtr: l('Далер бо чанд забон гап зада метавонад?', 'На скольких языках говорит Далер?'), opts: ['two', 'three', 'four'], ans: 1 },
          { q: "What can't he do?", qtr: l('Ӯ чӣ кор карда наметавонад?', 'Что он не умеет?'), opts: ['swim', 'cook', 'play football'], ans: 1 },
          { q: 'What is he doing now?', qtr: l('Ӯ ҳоло чӣ кор карда истодааст?', 'Что он делает сейчас?'), opts: ['He is reading.', 'He is watching TV.', 'He is cooking.'], ans: 1 },
        ],
      },
      { k: 'build', q: l('Ӯ хӯрок пухта наметавонад.', 'Он не умеет готовить.'), ans: "He can't cook", extra: ['can', 'cooks', 'is'] },
      { k: 'listen', ans: 'He likes reading and listening to music', extra: ['like', 'read', 'watch'], tr: l('Ӯ хондан ва мусиқӣ гӯш карданро дӯст медорад', 'Он любит читать и слушать музыку') },
      { k: 'speak', en: 'In my free time I like reading.', tr: l('Дар вақти холӣ ман хонданро дӯст медорам.', 'В свободное время я люблю читать.') },
    ],
  },
  u9: {
    id: 'u9r',
    read: true,
    title: l('Хониш: Шанбеи гузашта', 'Чтение: Прошлая суббота'),
    ex: [
      {
        k: 'read',
        title: 'Last weekend',
        text: 'Last Saturday I went to Khujand with my family. We went by train. It was a long trip, but it was fun. We visited my grandmother and had dinner at her house. She cooked plov. On Sunday we walked in the park, and I bought a new bag. We came home late in the evening.',
        tr: l(
          'Шанбеи гузашта ман бо оилаам ба Хуҷанд рафтам. Мо бо қатора рафтем. Сафар дароз буд, аммо шавқовар буд. Мо ба дидани бибиам рафтем ва дар хонаи ӯ хӯроки шом хӯрдем. Ӯ палав пухт. Рӯзи якшанбе мо дар боғ сайр кардем ва ман сумкаи нав харидам. Мо бегоҳ дер ба хона омадем.',
          'В прошлую субботу я ездил с семьёй в Худжанд. Мы поехали на поезде. Поездка была долгой, но весёлой. Мы навестили бабушку и поужинали у неё дома. Она приготовила плов. В воскресенье мы гуляли в парке, и я купил новую сумку. Домой мы вернулись поздно вечером.',
        ),
        qs: [
          { q: 'How did they go to Khujand?', qtr: l('Онҳо чӣ тавр ба Хуҷанд рафтанд?', 'Как они поехали в Худжанд?'), opts: ['by bus', 'by train', 'by car'], ans: 1 },
          { q: 'What did the grandmother cook?', qtr: l('Бибӣ чӣ пухт?', 'Что приготовила бабушка?'), opts: ['plov', 'bread', 'eggs'], ans: 0 },
          { q: 'What did the writer buy?', qtr: l('Муаллифи матн чӣ харид?', 'Что купил автор?'), opts: ['a dress', 'a bag', 'shoes'], ans: 1 },
          { q: 'When did they come home?', qtr: l('Онҳо кай ба хона омаданд?', 'Когда они вернулись домой?'), opts: ['in the morning', 'late in the evening', 'on Saturday'], ans: 1 },
        ],
      },
      { k: 'build', q: l('Мо бо қатора рафтем.', 'Мы поехали на поезде.'), ans: 'We went by train', extra: ['go', 'the', 'on'] },
      { k: 'listen', ans: 'She cooked plov', extra: ['cook', 'cooks', 'he'], tr: l('Ӯ палав пухт', 'Она приготовила плов') },
      { k: 'speak', en: 'Last Saturday I went to Khujand.', tr: l('Шанбеи гузашта ман ба Хуҷанд рафтам.', 'В прошлую субботу я ездил в Худжанд.') },
    ],
  },
  u10: {
    id: 'u10r',
    read: true,
    title: l('Хониш: Паёми Зарина', 'Чтение: Сообщение Зарины'),
    ex: [
      {
        k: 'read',
        title: 'A message',
        text: "Hi Malika!\nWhat are you going to do this weekend? I'm going to visit my grandmother on Saturday, but on Sunday I'm not busy. Would you like to come to the park with me? The weather will be sunny and hot. Let's take some water! I'll call you tomorrow.\nZarina",
        tr: l(
          'Салом, Малика!\nТу дар рӯзҳои истироҳат чӣ кор карданӣ ҳастӣ? Ман рӯзи шанбе ба дидани бибиам рафтанӣ ҳастам, аммо рӯзи якшанбе банд нестам. Бо ман ба боғ рафтан мехоҳӣ? Ҳаво офтобӣ ва гарм мешавад. Биё, об гирем! Фардо ба ту занг мезанам.\nЗарина',
          'Привет, Малика!\nЧто ты собираешься делать в выходные? В субботу я собираюсь навестить бабушку, а в воскресенье я свободна. Хочешь пойти со мной в парк? Будет солнечно и жарко. Давай возьмём воды! Я позвоню тебе завтра.\nЗарина',
        ),
        qs: [
          { q: 'What is Zarina going to do on Saturday?', qtr: l('Зарина рӯзи шанбе чӣ кор карданӣ аст?', 'Что Зарина собирается делать в субботу?'), opts: ['go to the park', 'visit her grandmother', 'go to work'], ans: 1 },
          { q: 'When can she go to the park?', qtr: l('Ӯ кай ба боғ рафта метавонад?', 'Когда она может пойти в парк?'), opts: ['on Saturday', 'on Sunday', 'today'], ans: 1 },
          { q: 'What will the weather be like?', qtr: l('Ҳаво чӣ хел мешавад?', 'Какая будет погода?'), opts: ['cold and rainy', 'sunny and hot', 'cold and sunny'], ans: 1 },
        ],
      },
      { k: 'build', q: l('Ба боғ омадан мехоҳӣ?', 'Хочешь прийти в парк?'), ans: 'Would you like to come to the park', extra: ['want', 'go', 'for'] },
      { k: 'listen', ans: "I'll call you tomorrow", extra: ['will', 'called', 'today'], tr: l('Фардо ба ту занг мезанам', 'Я позвоню тебе завтра') },
      { k: 'speak', en: "I'm going to visit my grandmother on Saturday.", tr: l('Ман рӯзи шанбе ба дидани бибиам рафтанӣ ҳастам.', 'В субботу я собираюсь навестить бабушку.') },
    ],
  },
  u11: {
    id: 'u11r',
    read: true,
    title: l('Хониш: Ду шаҳр', 'Чтение: Два города'),
    ex: [
      {
        k: 'read',
        title: 'Two cities',
        text: "Dushanbe and Khujand are two beautiful cities in Tajikistan. Dushanbe is the capital, and it is bigger than Khujand. But Khujand is older than Dushanbe: it is more than 2,500 years old! In summer, Khujand is often hotter. Many people think that the best plov is in Khujand, but people in Dushanbe don't agree!",
        tr: l(
          'Душанбе ва Хуҷанд ду шаҳри зебои Тоҷикистон ҳастанд. Душанбе пойтахт аст ва аз Хуҷанд калонтар аст. Аммо Хуҷанд аз Душанбе куҳантар аст: синну соли он зиёда аз 2500 сол аст! Тобистон дар Хуҷанд аксар вақт гармтар аст. Бисёр одамон фикр мекунанд, ки беҳтарин палав дар Хуҷанд аст, аммо мардуми Душанбе розӣ нестанд!',
          'Душанбе и Худжанд — два красивых города Таджикистана. Душанбе — столица, и он больше Худжанда. Но Худжанд старше Душанбе: ему более 2500 лет! Летом в Худжанде часто жарче. Многие думают, что лучший плов — в Худжанде, но жители Душанбе не согласны!',
        ),
        qs: [
          { q: 'Which city is bigger?', qtr: l('Кадом шаҳр калонтар аст?', 'Какой город больше?'), opts: ['Dushanbe', 'Khujand'], ans: 0 },
          { q: 'Which city is older?', qtr: l('Кадом шаҳр куҳантар аст?', 'Какой город старше?'), opts: ['Dushanbe', 'Khujand'], ans: 1 },
          { q: 'Where is the best plov, many people think?', qtr: l('Ба фикри бисёриҳо, беҳтарин палав дар куҷост?', 'Где, по мнению многих, лучший плов?'), opts: ['in Dushanbe', 'in Khujand', 'in Moscow'], ans: 1 },
        ],
      },
      { k: 'build', q: l('Душанбе аз Хуҷанд калонтар аст.', 'Душанбе больше Худжанда.'), ans: 'Dushanbe is bigger than Khujand', extra: ['more', 'big', 'that'] },
      { k: 'listen', ans: 'Khujand is older than Dushanbe', extra: ['old', 'more', 'that'], tr: l('Хуҷанд аз Душанбе куҳантар аст', 'Худжанд старше Душанбе') },
      { k: 'speak', en: 'Dushanbe is the capital of Tajikistan.', tr: l('Душанбе пойтахти Тоҷикистон аст.', 'Душанбе — столица Таджикистана.') },
    ],
  },
  u12: {
    id: 'u12r',
    read: true,
    title: l('Хониш: Дар назди духтур', 'Чтение: У врача'),
    ex: [
      {
        k: 'read',
        title: "At the doctor's",
        text: "Doctor: Hello. How are you feeling?\nRustam: Not very well. I have a headache and a fever.\nDoctor: Do you have a cold?\nRustam: Yes, and my back hurts too.\nDoctor: You should rest and drink a lot of water. Take this medicine three times a day. You shouldn't go to work this week.\nRustam: Thank you, doctor.",
        tr: l(
          'Духтур: Салом. Худро чӣ хел ҳис мекунед?\nРустам: Чандон хуб не. Сарам дард мекунад ва таб дорам.\nДухтур: Шамол хӯрдаед?\nРустам: Ҳа, пуштам ҳам дард мекунад.\nДухтур: Шумо бояд истироҳат кунед ва бисёр об нӯшед. Ин доруро рӯзе се маротиба истеъмол кунед. Ин ҳафта ба шумо ба кор рафтан лозим нест.\nРустам: Ташаккур, духтур.',
          'Врач: Здравствуйте. Как вы себя чувствуете?\nРустам: Не очень. У меня болит голова и температура.\nВрач: Вы простудились?\nРустам: Да, и спина тоже болит.\nВрач: Вам нужно отдыхать и пить много воды. Принимайте это лекарство три раза в день. На этой неделе вам не стоит ходить на работу.\nРустам: Спасибо, доктор.',
        ),
        qs: [
          { q: 'What is wrong with Rustam?', qtr: l('Рустам чӣ дард дорад?', 'Что с Рустамом?'), opts: ['a headache and a fever', 'a toothache', 'his leg hurts'], ans: 0 },
          { q: 'What should he drink?', qtr: l('Ӯ бояд чӣ нӯшад?', 'Что ему нужно пить?'), opts: ['coffee', 'water', 'juice'], ans: 1 },
          { q: 'How many times a day should he take the medicine?', qtr: l('Доруро рӯзе чанд маротиба истеъмол кунад?', 'Сколько раз в день принимать лекарство?'), opts: ['once', 'twice', 'three times'], ans: 2 },
        ],
      },
      { k: 'build', q: l('Ин ҳафта ба шумо ба кор рафтан лозим нест.', 'На этой неделе вам не стоит ходить на работу.'), ans: "You shouldn't go to work this week", extra: ['should', 'goes', 'day'] },
      { k: 'listen', ans: 'I have a headache and a fever', extra: ['has', 'cold', 'am'], tr: l('Сарам дард мекунад ва таб дорам', 'У меня болит голова и температура') },
      { k: 'speak', en: 'I have a headache and a fever.', tr: l('Сарам дард мекунад ва таб дорам.', 'У меня болит голова и температура.') },
    ],
  },
  u13: {
    id: 'u13r',
    read: true,
    title: l('Хониш: Мактуб аз Лондон', 'Чтение: Письмо из Лондона'),
    ex: [
      {
        k: 'read',
        title: 'Hello from London',
        text: "Hi Bobur,\nI'm writing from London! My flight was at six in the morning, so I got up very early. The airport was very big. Now I'm at a small hotel near the station. My room is nice, and breakfast is included. Tomorrow I have to go to a meeting, but on Saturday I don't have to work. I'd like to visit the British Museum.\nSee you soon,\nKamila",
        tr: l(
          'Салом, Бобур!\nАз Лондон менависам! Парвози ман соати шаши саҳар буд, барои ҳамин ман хеле барвақт хестам. Фурудгоҳ хеле калон буд. Ҳоло ман дар як меҳмонхонаи хурд дар наздикии истгоҳ ҳастам. Ҳуҷраам хуб аст ва наҳорӣ ба нарх дохил аст. Фардо ман бояд ба ҷаласа равам, аммо рӯзи шанбе кор кардан лозим нест. Мехоҳам Осорхонаи Британияро бинам.\nТо дидор,\nКамила',
          'Привет, Бобур!\nПишу из Лондона! Мой рейс был в шесть утра, поэтому я встала очень рано. Аэропорт был очень большой. Сейчас я в маленькой гостинице рядом с вокзалом. Номер хороший, и завтрак включён. Завтра мне нужно идти на совещание, а в субботу работать не нужно. Я хотела бы сходить в Британский музей.\nДо встречи,\nКамила',
        ),
        qs: [
          { q: 'When was the flight?', qtr: l('Парвоз кай буд?', 'Когда был рейс?'), opts: ['at six in the morning', 'at six in the evening', 'at nine'], ans: 0 },
          { q: 'Is breakfast included?', qtr: l('Наҳорӣ ба нарх дохил аст?', 'Завтрак включён?'), opts: [YES, NO], ans: 0 },
          { q: 'What does Kamila have to do tomorrow?', qtr: l('Камила фардо бояд чӣ кор кунад?', 'Что Камиле нужно сделать завтра?'), opts: ['go to a meeting', 'visit a museum', 'go home'], ans: 0 },
          { q: 'Does she have to work on Saturday?', qtr: l('Ӯ рӯзи шанбе бояд кор кунад?', 'Ей нужно работать в субботу?'), opts: [YES, NO], ans: 1 },
        ],
      },
      { k: 'build', q: l('Наҳорӣ ба нарх дохил аст.', 'Завтрак включён.'), ans: 'Breakfast is included', extra: ['are', 'lunch', 'include'] },
      { k: 'listen', ans: "I'd like to visit the museum", extra: ['want', 'visited', 'for'], tr: l('Мехоҳам осорхонаро бинам', 'Я хотела бы сходить в музей') },
      { k: 'speak', en: "I'd like to book a room for two nights.", tr: l('Ба ман барои ду шаб як ҳуҷра лозим аст.', 'Я хотел бы номер на две ночи.') },
    ],
  },
  u14: {
    id: 'u14r',
    read: true,
    title: l('Хониш: Шаҳло', 'Чтение: Шахло'),
    ex: [
      {
        k: 'read',
        title: 'My job',
        text: "My name is Shahlo, and I'm a nurse. I work in a big hospital in Dushanbe. I usually work from eight to five, but sometimes I work at night. I'm always busy, but I love my job because I help people. I have never been to another country, but next year I'm going to visit Turkey with my husband.",
        tr: l(
          'Номи ман Шаҳло аст ва ман ҳамшираи шафқат ҳастам. Ман дар як беморхонаи калон дар Душанбе кор мекунам. Одатан аз соати ҳашт то панҷ кор мекунам, аммо баъзан шабона кор мекунам. Ман ҳамеша банд ҳастам, аммо корамро дӯст медорам, чунки ба одамон ёрӣ медиҳам. Ман ҳеҷ гоҳ дар кишвари дигар набудаам, аммо соли оянда бо шавҳарам ба Туркия рафтанӣ ҳастам.',
          'Меня зовут Шахло, я медсестра. Я работаю в большой больнице в Душанбе. Обычно я работаю с восьми до пяти, но иногда работаю ночью. Я всегда занята, но люблю свою работу, потому что помогаю людям. Я никогда не была за границей, но в следующем году собираюсь поехать в Турцию с мужем.',
        ),
        qs: [
          { q: "What is Shahlo's job?", qtr: l('Касби Шаҳло чист?', 'Кем работает Шахло?'), opts: ['a doctor', 'a nurse', 'a teacher'], ans: 1 },
          { q: 'Does she sometimes work at night?', qtr: l('Ӯ баъзан шабона кор мекунад?', 'Она иногда работает ночью?'), opts: [YES, NO], ans: 0 },
          { q: 'Has she been to another country?', qtr: l('Ӯ дар кишвари дигар будааст?', 'Она бывала за границей?'), opts: [YES, NO], ans: 1 },
          { q: 'Where is she going next year?', qtr: l('Ӯ соли оянда ба куҷо меравад?', 'Куда она поедет в следующем году?'), opts: ['Turkey', 'Russia', 'London'], ans: 0 },
        ],
      },
      { k: 'build', q: l('Ман ҳамеша банд ҳастам.', 'Я всегда занята.'), ans: 'I am always busy', extra: ['never', 'is', 'usually'] },
      { k: 'listen', ans: 'I love my job because I help people', extra: ['loves', 'helps', 'but'], tr: l('Ман корамро дӯст медорам, чунки ба одамон ёрӣ медиҳам', 'Я люблю свою работу, потому что помогаю людям') },
      { k: 'speak', en: 'I usually work from eight to five.', tr: l('Ман одатан аз соати ҳашт то панҷ кор мекунам.', 'Обычно я работаю с восьми до пяти.') },
    ],
  },
  u15: {
    id: 'u15r',
    read: true,
    title: l('Хониш: Ҳаёти нав', 'Чтение: Новая жизнь'),
    ex: [
      {
        k: 'read',
        title: 'A new life',
        text: "Akmal moved to Moscow three years ago. He has lived there for three years, and he has worked for the same company since last spring. At first, life was difficult because his Russian wasn't very good. He has already made many friends, but he hasn't found a flat near his work yet. He has just bought a car, so now he doesn't have to take the metro.",
        tr: l(
          'Акмал се сол пеш ба Маскав кӯчид. Ӯ се сол боз дар он ҷо зиндагӣ мекунад ва аз баҳори гузашта дар як ширкат кор мекунад. Дар аввал зиндагӣ душвор буд, чунки русии ӯ чандон хуб набуд. Ӯ аллакай дӯстони зиёд пайдо кардааст, аммо ҳанӯз дар наздикии ҷои кораш хона наёфтааст. Ӯ навакак мошин харид, барои ҳамин ҳоло ба ӯ бо метро рафтан лозим нест.',
          'Акмал переехал в Москву три года назад. Он живёт там три года и с прошлой весны работает в одной компании. Сначала жить было трудно, потому что он плохо говорил по-русски. Он уже нашёл много друзей, но квартиру рядом с работой ещё не нашёл. Он только что купил машину, так что теперь ему не нужно ездить на метро.',
        ),
        qs: [
          { q: 'How long has Akmal lived in Moscow?', qtr: l('Акмал чанд вақт боз дар Маскав зиндагӣ мекунад?', 'Как долго Акмал живёт в Москве?'), opts: ['for two years', 'for three years', 'since last spring'], ans: 1 },
          { q: 'Why was life difficult at first?', qtr: l('Чаро дар аввал зиндагӣ душвор буд?', 'Почему сначала было трудно?'), opts: ["His Russian wasn't very good.", "He didn't have friends.", "He didn't have a car."], ans: 0 },
          { q: 'Has he found a flat near his work?', qtr: l('Ӯ дар наздикии ҷои кораш хона ёфтааст?', 'Он нашёл квартиру рядом с работой?'), opts: ['Yes, he has.', 'No, not yet.'], ans: 1 },
          { q: 'What has he just bought?', qtr: l('Ӯ навакак чӣ харид?', 'Что он только что купил?'), opts: ['a flat', 'a car', 'a phone'], ans: 1 },
        ],
      },
      { k: 'build', q: l('Ӯ навакак мошин харид.', 'Он только что купил машину.'), ans: 'He has just bought a car', extra: ['buy', 'yet', 'have'] },
      { k: 'listen', ans: 'He has already made many friends', extra: ['yet', 'make', 'have'], tr: l('Ӯ аллакай дӯстони зиёд пайдо кардааст', 'Он уже нашёл много друзей') },
      { k: 'speak', en: 'I have lived here for three years.', tr: l('Ман се сол боз дар ин ҷо зиндагӣ мекунам.', 'Я живу здесь три года.') },
    ],
  },
  u16: {
    id: 'u16r',
    read: true,
    title: l('Хониш: Шоми аҷиб', 'Чтение: Странный вечер'),
    ex: [
      {
        k: 'read',
        title: 'A strange evening',
        text: 'Last winter I was walking home from work. It was late, and it was snowing. Suddenly, I saw a small dog in the street. It was cold and hungry. I used to be afraid of dogs, but this one looked so sad. First, I gave it some bread. Then I took it home. After that, the dog never left. Now it sleeps next to my bed every night!',
        tr: l(
          'Зимистони гузашта ман аз кор ба хона мерафтам. Дер буд ва барф меборид. Ногаҳон ман дар кӯча як саги хурдро дидам. Он хунук хӯрда ва гурусна буд. Ман пештар аз сагҳо метарсидам, аммо ин саг хеле ғамгин менамуд. Аввал ман ба он каме нон додам. Баъд онро ба хона бурдам. Пас аз он саг дигар нарафт. Ҳоло он ҳар шаб дар паҳлӯи кати ман хоб мекунад!',
          'Прошлой зимой я шёл с работы домой. Было поздно, шёл снег. Вдруг я увидел на улице маленькую собаку. Ей было холодно, и она была голодна. Раньше я боялся собак, но эта выглядела такой грустной. Сначала я дал ей немного хлеба. Потом я взял её домой. После этого собака так и осталась. Теперь она каждую ночь спит рядом с моей кроватью!',
        ),
        qs: [
          { q: 'What was the weather like?', qtr: l('Ҳаво чӣ хел буд?', 'Какая была погода?'), opts: ['It was raining.', 'It was snowing.', 'It was sunny.'], ans: 1 },
          { q: 'What did the writer see?', qtr: l('Муаллифи матн чиро дид?', 'Что увидел автор?'), opts: ['a cat', 'a small dog', 'a friend'], ans: 1 },
          { q: 'Was the writer afraid of dogs before?', qtr: l('Муаллиф пештар аз сагҳо метарсид?', 'Автор раньше боялся собак?'), opts: [YES, NO], ans: 0 },
          { q: 'Where does the dog sleep now?', qtr: l('Ҳоло саг дар куҷо хоб мекунад?', 'Где теперь спит собака?'), opts: ['in the street', 'in the kitchen', 'next to the bed'], ans: 2 },
        ],
      },
      { k: 'build', q: l('Ман пештар аз сагҳо метарсидам.', 'Раньше я боялся собак.'), ans: 'I used to be afraid of dogs', extra: ['use', 'was', 'from'] },
      { k: 'listen', ans: 'I was walking home from work', extra: ['were', 'walked', 'to'], tr: l('Ман аз кор ба хона мерафтам', 'Я шёл с работы домой') },
      { k: 'speak', en: 'Suddenly, I saw a small dog in the street.', tr: l('Ногаҳон ман дар кӯча як саги хурдро дидам.', 'Вдруг я увидел на улице маленькую собаку.') },
    ],
  },
  u17: {
    id: 'u17r',
    read: true,
    title: l('Хониш: Агар ман бой мебудам', 'Чтение: Если бы я был богат'),
    ex: [
      {
        k: 'read',
        title: 'A million dollars',
        text: "What would you do if you had a million dollars? My friend Jamshed says that he would buy a big house for his parents. My sister would travel around the world. If I had a lot of money, I would open a school in my village. But I don't have a million dollars, so if I want a better life, I will work hard and study English every day!",
        tr: l(
          'Агар як миллион доллар медоштед, чӣ кор мекардед? Дӯстам Ҷамшед мегӯяд, ки барои падару модараш хонаи калон мехарид. Хоҳарам ба гирди ҷаҳон сафар мекард. Агар ман пули зиёд медоштам, дар деҳаам мактаб мекушодам. Аммо ман як миллион доллар надорам, барои ҳамин агар зиндагии беҳтар хоҳам, сахт кор мекунам ва ҳар рӯз англисӣ мехонам!',
          'Что бы вы сделали, если бы у вас был миллион долларов? Мой друг Джамшед говорит, что купил бы большой дом для родителей. Моя сестра путешествовала бы по миру. Если бы у меня было много денег, я бы открыл школу в своей деревне. Но миллиона долларов у меня нет, так что если я хочу жизнь получше, я буду много работать и каждый день учить английский!',
        ),
        qs: [
          { q: 'What would Jamshed buy?', qtr: l('Ҷамшед чӣ мехарид?', 'Что купил бы Джамшед?'), opts: ['a car', 'a big house for his parents', 'a school'], ans: 1 },
          { q: 'What would the writer do?', qtr: l('Муаллиф чӣ кор мекард?', 'Что сделал бы автор?'), opts: ['travel around the world', 'open a school', 'buy a house'], ans: 1 },
          { q: 'What will the writer do for a better life?', qtr: l('Муаллиф барои зиндагии беҳтар чӣ кор мекунад?', 'Что автор будет делать ради лучшей жизни?'), opts: ['wait for a million dollars', 'work hard and study English', 'go to London'], ans: 1 },
        ],
      },
      { k: 'build', q: l('Агар ман пули зиёд медоштам, мактаб мекушодам.', 'Если бы у меня было много денег, я бы открыл школу.'), ans: 'If I had a lot of money I would open a school', extra: ['have', 'will', 'opened'] },
      { k: 'listen', ans: 'My sister would travel around the world', extra: ['will', 'travels', 'for'], tr: l('Хоҳарам ба гирди ҷаҳон сафар мекард', 'Моя сестра путешествовала бы по миру') },
      { k: 'speak', en: 'If I had a million dollars, I would travel.', tr: l('Агар як миллион доллар медоштам, сафар мекардам.', 'Если бы у меня был миллион долларов, я бы путешествовал.') },
    ],
  },
  u18: {
    id: 'u18r',
    read: true,
    title: l('Хониш: Атлас', 'Чтение: Атлас'),
    ex: [
      {
        k: 'read',
        title: 'Atlas',
        text: 'Atlas is a traditional silk fabric which is made in Central Asia. It has been made in the Fergana Valley for hundreds of years. The beautiful patterns are usually made by hand. In the past, atlas dresses were worn only on special days, but today young women who like fashion wear them in the city too. Atlas is also sold to tourists who visit Tajikistan.',
        tr: l(
          'Атлас матои анъанавии абрешимӣ аст, ки дар Осиёи Миёна сохта мешавад. Онро садсолаҳо боз дар водии Фарғона месозанд. Нақшҳои зебо одатан бо даст сохта мешаванд. Дар гузашта либосҳои атласӣ танҳо дар рӯзҳои махсус пӯшида мешуданд, аммо имрӯз духтарони ҷавоне, ки мӯдро дӯст медоранд, онҳоро дар шаҳр ҳам мепӯшанд. Атлас ба сайёҳоне, ки ба Тоҷикистон меоянд, низ фурӯхта мешавад.',
          'Атлас — традиционная шёлковая ткань, которую делают в Центральной Азии. Её делают в Ферганской долине уже сотни лет. Красивые узоры обычно делают вручную. Раньше платья из атласа носили только по особым дням, а сегодня их носят и в городе молодые женщины, которые любят моду. Атлас также продают туристам, которые приезжают в Таджикистан.',
        ),
        qs: [
          { q: 'What is atlas?', qtr: l('Атлас чист?', 'Что такое атлас?'), opts: ['a kind of food', 'a silk fabric', 'a city'], ans: 1 },
          { q: 'How are the patterns usually made?', qtr: l('Нақшҳо одатан чӣ тавр сохта мешаванд?', 'Как обычно делают узоры?'), opts: ['by machines', 'by hand', 'in China'], ans: 1 },
          { q: 'Who wears atlas in the city today?', qtr: l('Имрӯз дар шаҳр киҳо атлас мепӯшанд?', 'Кто сегодня носит атлас в городе?'), opts: ['only old women', 'young women who like fashion', 'only tourists'], ans: 1 },
        ],
      },
      { k: 'build', q: l('Атлас дар Осиёи Миёна сохта мешавад.', 'Атлас делают в Центральной Азии.'), ans: 'Atlas is made in Central Asia', extra: ['makes', 'are', 'by'] },
      { k: 'listen', ans: 'The patterns are made by hand', extra: ['is', 'make', 'from'], tr: l('Нақшҳо бо даст сохта мешаванд', 'Узоры делают вручную') },
      { k: 'speak', en: 'This dress was made in Tajikistan.', tr: l('Ин либос дар Тоҷикистон сохта шудааст.', 'Это платье сделано в Таджикистане.') },
    ],
  },
  u19: {
    id: 'u19r',
    read: true,
    title: l('Хониш: Телефон дар мактаб?', 'Чтение: Телефон в школе?'),
    ex: [
      {
        k: 'read',
        title: 'Phones at school?',
        text: "Should children use phones at school? Some people think that phones are useful because students can find information quickly. In my opinion, that might be true, but phones are also a big problem. Children who are always online don't have enough time to talk to their friends. I don't agree that students need phones in class. I think phones should stay in their bags during lessons.",
        tr: l(
          'Оё бачаҳо бояд дар мактаб телефон истифода баранд? Баъзеҳо фикр мекунанд, ки телефон фоиданок аст, чунки хонандагон метавонанд зуд маълумот ёбанд. Ба назари ман, шояд ин дуруст бошад, аммо телефонҳо мушкили калон ҳам ҳастанд. Бачаҳое, ки ҳамеша дар интернетанд, барои сӯҳбат бо дӯстонашон вақти кофӣ надоранд. Ман розӣ нестам, ки хонандагон дар дарс телефон лозим доранд. Ба фикрам, телефонҳо бояд ҳангоми дарс дар сумкаҳо монанд.',
          'Нужно ли детям пользоваться телефонами в школе? Некоторые думают, что телефоны полезны, потому что ученики могут быстро найти информацию. По-моему, это может быть правдой, но телефоны — это и большая проблема. У детей, которые всегда онлайн, не хватает времени на общение с друзьями. Я не согласен, что ученикам нужны телефоны на уроках. Я думаю, во время уроков телефоны должны лежать в сумках.',
        ),
        qs: [
          { q: 'Why do some people like phones at school?', qtr: l('Чаро баъзеҳо телефонро дар мактаб дӯст медоранд?', 'Почему некоторым нравятся телефоны в школе?'), opts: ['Students can find information quickly.', 'Phones are cheap.', 'Phones are beautiful.'], ans: 0 },
          { q: 'Does the writer agree that students need phones in class?', qtr: l('Муаллиф розӣ аст, ки дар дарс телефон лозим аст?', 'Согласен ли автор, что на уроках нужны телефоны?'), opts: [YES, NO], ans: 1 },
          { q: 'What problem does the writer see?', qtr: l('Муаллиф чӣ мушкилро мебинад?', 'Какую проблему видит автор?'), opts: ["Children don't have enough time to talk to friends.", 'Phones are too expensive.', 'Phones are too heavy.'], ans: 0 },
        ],
      },
      { k: 'build', q: l('Ман бо шумо розӣ нестам.', 'Я с вами не согласен.'), ans: "I don't agree with you", extra: ['am', 'agrees', 'not'] },
      { k: 'listen', ans: 'That might be true', extra: ['must', 'is', 'are'], tr: l('Шояд ин дуруст бошад', 'Может быть, это правда') },
      { k: 'speak', en: 'In my opinion, phones should stay in bags.', tr: l('Ба назари ман, телефонҳо бояд дар сумкаҳо монанд.', 'По-моему, телефоны должны лежать в сумках.') },
    ],
  },
  u20: {
    id: 'u20r',
    read: true,
    title: l('Хониш: Мусоҳибаи Нилуфар', 'Чтение: Собеседование Нилуфар'),
    ex: [
      {
        k: 'read',
        title: 'A job interview',
        text: "Manager: Why do you want this job?\nNilufar: I enjoy working with people, and I'm interested in technology. I want to learn new things.\nManager: Do you have any experience?\nNilufar: Yes, I have worked in an online shop for two years. I decided to look for a new job because I want to grow.\nManager: Thank you. We'll call you on Friday.\nLater, Nilufar told her mother that the manager was very kind and that he would call her on Friday.",
        tr: l(
          'Мудир: Чаро шумо ин корро мехоҳед?\nНилуфар: Ман аз кор бо одамон лаззат мебарам ва ба технология шавқ дорам. Мехоҳам чизҳои нав омӯзам.\nМудир: Шумо таҷриба доред?\nНилуфар: Ҳа, ман ду сол боз дар як мағозаи онлайн кор мекунам. Қарор додам, ки кори нав ҷӯям, чунки мехоҳам рушд кунам.\nМудир: Ташаккур. Рӯзи ҷумъа ба шумо занг мезанем.\nБаъдтар Нилуфар ба модараш гуфт, ки мудир хеле меҳрубон буд ва рӯзи ҷумъа ба ӯ занг мезанад.',
          'Менеджер: Почему вы хотите эту работу?\nНилуфар: Мне нравится работать с людьми, и мне интересны технологии. Я хочу учиться новому.\nМенеджер: У вас есть опыт?\nНилуфар: Да, я два года работаю в интернет-магазине. Я решила искать новую работу, потому что хочу расти.\nМенеджер: Спасибо. Мы позвоним вам в пятницу.\nПозже Нилуфар сказала маме, что менеджер был очень добрым и что он позвонит ей в пятницу.',
        ),
        qs: [
          { q: 'What does Nilufar enjoy?', qtr: l('Нилуфар аз чӣ лаззат мебарад?', 'Что нравится Нилуфар?'), opts: ['working with people', 'working alone', 'cooking'], ans: 0 },
          { q: 'How long has she worked in an online shop?', qtr: l('Ӯ чанд вақт боз дар мағозаи онлайн кор мекунад?', 'Как долго она работает в интернет-магазине?'), opts: ['for one year', 'for two years', 'since Friday'], ans: 1 },
          { q: 'When will the manager call?', qtr: l('Мудир кай занг мезанад?', 'Когда позвонит менеджер?'), opts: ['on Monday', 'on Friday', 'tomorrow'], ans: 1 },
          { q: 'What did Nilufar tell her mother?', qtr: l('Нилуфар ба модараш чӣ гуфт?', 'Что Нилуфар сказала маме?'), opts: ['that the manager was kind', 'that she got the job', 'that the job was boring'], ans: 0 },
        ],
      },
      { k: 'build', q: l('Ман аз кор бо одамон лаззат мебарам.', 'Мне нравится работать с людьми.'), ans: 'I enjoy working with people', extra: ['to', 'work', 'enjoys'] },
      { k: 'listen', ans: "I'm interested in technology", extra: ['interesting', 'on', 'am'], tr: l('Ман ба технология шавқ дорам', 'Мне интересны технологии') },
      { k: 'speak', en: 'I want to learn new things.', tr: l('Ман мехоҳам чизҳои нав омӯзам.', 'Я хочу учиться новому.') },
    ],
  },
}
