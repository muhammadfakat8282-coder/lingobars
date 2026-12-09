import type { Course, L } from '../types'

const l = (tg: string, ru: string): L => ({ tg, ru })

/** English for Tajik and Russian speakers. A1, first units. */
export const EN: Course = {
  id: 'en',
  name: l('Англисӣ', 'Английский'),
  units: [
    {
      id: 'u1',
      level: 'A1',
      color: '#12a4a0',
      title: l('Шиносоӣ', 'Знакомство'),
      desc: l('Салом гуфтан ва худро муаррифӣ кардан', 'Здороваться и представляться'),
      lessons: [
        {
          id: 'u1l1',
          title: l('Салом!', 'Привет!'),
          ex: [
            { k: 'new', en: 'Hello', tr: l('Салом', 'Здравствуйте / привет'), pic: '👋' },
            { k: 'new', en: 'Goodbye', tr: l('Хайр', 'До свидания'), pic: '🚪' },
            { k: 'choose', en: 'Hello', opts: [l('Хайр', 'До свидания'), l('Салом', 'Привет'), l('Ташаккур', 'Спасибо')], ans: 1 },
            { k: 'new', en: 'Thank you', tr: l('Ташаккур', 'Спасибо'), pic: '🙏' },
            { k: 'new', en: 'Yes', tr: l('Ҳа', 'Да'), pic: '✅' },
            { k: 'new', en: 'No', tr: l('Не', 'Нет'), pic: '❌' },
            { k: 'pick', q: l('Ташаккур', 'Спасибо'), opts: ['Goodbye', 'Thank you', 'Yes'], ans: 1 },
            { k: 'match', pairs: [['Hello', l('Салом', 'Привет')], ['Goodbye', l('Хайр', 'До свидания')], ['Yes', l('Ҳа', 'Да')], ['No', l('Не', 'Нет')], ['Thank you', l('Ташаккур', 'Спасибо')]] },
            { k: 'new', en: 'Please', tr: l('Лутфан', 'Пожалуйста'), pic: '🤲' },
            { k: 'build', q: l('Ҳа, ташаккур.', 'Да, спасибо.'), ans: 'Yes thank you', extra: ['No', 'please', 'Hello'] },
            { k: 'listen', ans: 'Hello thank you', extra: ['Goodbye', 'No', 'please'], tr: l('Салом, ташаккур', 'Привет, спасибо') },
            { k: 'choose', en: 'Please', opts: [l('Лутфан', 'Пожалуйста'), l('Не', 'Нет'), l('Салом', 'Привет')], ans: 0 },
            { k: 'speak', en: 'Hello! Thank you.', tr: l('Салом! Ташаккур.', 'Привет! Спасибо.') },
            { k: 'build', q: l('Не, ташаккур. Хайр!', 'Нет, спасибо. До свидания!'), ans: 'No thank you Goodbye', extra: ['Yes', 'Hello'] },
          ],
        },
        {
          id: 'u1l2',
          title: l('Номи ман…', 'Меня зовут…'),
          ex: [
            { k: 'new', en: 'I', tr: l('Ман', 'Я'), pic: '🙋' },
            { k: 'new', en: 'you', tr: l('ту, шумо', 'ты, вы'), pic: '👉' },
            { k: 'new', en: 'My name is Ali.', tr: l('Номи ман Алӣ аст.', 'Меня зовут Али.'), pic: '🪪' },
            {
              k: 'tip',
              title: l('Худро чӣ тавр муаррифӣ кунем', 'Как представиться'),
              body: l(
                'Ду роҳ ҳаст: «My name is …» (номи ман … аст) ва «I am …» (ман … ҳастам). «I» ҳамеша бо ҳарфи калон навишта мешавад, ҳатто дар мобайни ҷумла.',
                'Есть два способа: «My name is …» (дословно «моё имя — …») и «I am …» («я — …»). «I» всегда пишется с большой буквы, даже в середине предложения.',
              ),
              examples: [
                ['My name is Nigina.', l('Номи ман Нигина аст.', 'Меня зовут Нигина.')],
                ['I am Rustam.', l('Ман Рустам ҳастам.', 'Я Рустам.')],
              ],
            },
            { k: 'pick', q: l('Ман Алӣ ҳастам.', 'Я Али.'), opts: ['I am Ali.', 'You are Ali.', 'My Ali is.'], ans: 0 },
            { k: 'build', q: l('Номи ман Нигина аст.', 'Меня зовут Нигина.'), ans: 'My name is Nigina', extra: ['you', 'I', 'am'] },
            { k: 'new', en: 'Nice to meet you!', tr: l('Аз шиносоӣ бо шумо шодам!', 'Приятно познакомиться!'), pic: '🤝' },
            { k: 'choose', en: 'Nice to meet you!', opts: [l('Номи шумо чист?', 'Как вас зовут?'), l('Хайр!', 'До свидания!'), l('Аз шиносоӣ шодам!', 'Приятно познакомиться!')], ans: 2 },
            { k: 'new', en: 'What is your name?', tr: l('Номи шумо чист?', 'Как вас зовут?'), pic: '❓' },
            { k: 'listen', ans: 'My name is Ali', extra: ['you', 'are', 'I'], tr: l('Номи ман Алӣ аст', 'Меня зовут Али') },
            { k: 'build', q: l('Салом! Номи шумо чист?', 'Привет! Как вас зовут?'), ans: 'Hello What is your name', extra: ['my', 'am', 'I'] },
            { k: 'match', pairs: [['I', l('ман', 'я')], ['you', l('шумо', 'вы')], ['my', l('-и ман', 'мой')], ['your', l('-и шумо', 'ваш')], ['name', l('ном', 'имя')]] },
            { k: 'speak', en: 'Nice to meet you!', tr: l('Аз шиносоӣ бо шумо шодам!', 'Приятно познакомиться!') },
            { k: 'speak', en: 'My name is Ali.', tr: l('Номи ман Алӣ аст.', 'Меня зовут Али.') },
          ],
        },
        {
          id: 'u1l3',
          title: l('Феъли «to be»', 'Глагол «to be»'),
          ex: [
            { k: 'new', en: 'student', tr: l('донишҷӯ, хонанда', 'студент, ученик'), pic: '🎒' },
            { k: 'new', en: 'teacher', tr: l('муаллим', 'учитель'), pic: '🧑‍🏫' },
            { k: 'new', en: 'he', tr: l('ӯ (мард)', 'он'), pic: '👨' },
            { k: 'new', en: 'she', tr: l('ӯ (зан)', 'она'), pic: '👩' },
            {
              k: 'tip',
              title: l('am, is, are', 'am, is, are'),
              body: l(
                'Дар англисӣ ҷумла бе феъл намешавад. Мо мегӯем «ман донишҷӯ ҳастам», англисҳо ҳам ҳамин тавр: «I am a student». Феъли «to be» се шакл дорад: I → am; he, she, it → is; you, we, they → are. Дар англисӣ барои «ӯ» ду калима ҳаст: «he» барои мард, «she» барои зан.',
                'В русском мы говорим «я студент» без глагола. В английском так нельзя: нужен глагол «to be» — «I am a student». Три формы: I → am; he, she, it → is; you, we, they → are.',
              ),
              examples: [
                ['I am a student.', l('Ман донишҷӯ ҳастам.', 'Я студент.')],
                ['She is a teacher.', l('Ӯ муаллим аст.', 'Она учитель.')],
                ['You are my friend.', l('Ту дӯсти ман ҳастӣ.', 'Ты мой друг.')],
              ],
            },
            { k: 'fill', before: 'I', after: 'a student.', opts: ['am', 'is', 'are'], ans: 0, tr: l('Ман донишҷӯ ҳастам.', 'Я студент.') },
            { k: 'fill', before: 'She', after: 'a teacher.', opts: ['am', 'is', 'are'], ans: 1, tr: l('Ӯ муаллим аст.', 'Она учитель.') },
            { k: 'new', en: 'friend', tr: l('дӯст', 'друг'), pic: '🫂' },
            { k: 'fill', before: 'You', after: 'my friend.', opts: ['am', 'is', 'are'], ans: 2, tr: l('Ту дӯсти ман ҳастӣ.', 'Ты мой друг.') },
            { k: 'build', q: l('Ӯ (мард) муаллим аст.', 'Он учитель.'), ans: 'He is a teacher', extra: ['She', 'am', 'are'] },
            { k: 'pick', q: l('Ман донишҷӯ ҳастам.', 'Я студент.'), opts: ['I student.', 'I is a student.', 'I am a student.'], ans: 2 },
            { k: 'fill', before: 'He', after: 'my friend.', opts: ['am', 'is', 'are'], ans: 1, tr: l('Ӯ дӯсти ман аст.', 'Он мой друг.') },
            { k: 'listen', ans: 'She is my friend', extra: ['He', 'am', 'teacher'], tr: l('Ӯ дӯсти ман аст', 'Она мой друг') },
            { k: 'match', pairs: [['he', l('ӯ (мард)', 'он')], ['she', l('ӯ (зан)', 'она')], ['student', l('донишҷӯ', 'студент')], ['teacher', l('муаллим', 'учитель')], ['friend', l('дӯст', 'друг')]] },
            { k: 'speak', en: 'I am a student.', tr: l('Ман донишҷӯ ҳастам.', 'Я студент.') },
          ],
        },
        {
          id: 'u1l4',
          title: l('Аз куҷо?', 'Откуда вы?'),
          ex: [
            { k: 'new', en: 'Where are you from?', tr: l('Шумо аз куҷо ҳастед?', 'Откуда вы?'), pic: '🌍' },
            { k: 'new', en: 'I am from Tajikistan.', tr: l('Ман аз Тоҷикистон ҳастам.', 'Я из Таджикистана.'), pic: '🇹🇯' },
            {
              k: 'tip',
              title: l('from ва in', 'from и in'),
              body: l(
                '«from» яъне «аз» (ҷои пайдоиш), «in» яъне «дар» (ҷое, ки ҳастед). Номи кишвару шаҳр ҳамеша бо ҳарфи калон навишта мешавад.',
                '«from» — это «из» (откуда вы родом), «in» — «в» (где вы находитесь). Названия стран и городов всегда с большой буквы.',
              ),
              examples: [
                ['I am from Russia.', l('Ман аз Русия ҳастам.', 'Я из России.')],
                ['I live in Dushanbe.', l('Ман дар Душанбе зиндагӣ мекунам.', 'Я живу в Душанбе.')],
              ],
            },
            { k: 'choose', en: 'Russia', opts: [l('Тоҷикистон', 'Таджикистан'), l('Русия', 'Россия'), l('Ӯзбекистон', 'Узбекистан')], ans: 1 },
            { k: 'build', q: l('Ман аз Русия ҳастам.', 'Я из России.'), ans: 'I am from Russia', extra: ['in', 'you', 'is'] },
            { k: 'new', en: 'I live in Dushanbe.', tr: l('Ман дар Душанбе зиндагӣ мекунам.', 'Я живу в Душанбе.'), pic: '🏙️' },
            { k: 'fill', before: 'I live', after: 'Moscow.', opts: ['from', 'in', 'is'], ans: 1, tr: l('Ман дар Маскав зиндагӣ мекунам.', 'Я живу в Москве.') },
            { k: 'fill', before: 'She is', after: 'Uzbekistan.', opts: ['from', 'in', 'am'], ans: 0, tr: l('Ӯ аз Ӯзбекистон аст.', 'Она из Узбекистана.') },
            { k: 'listen', ans: 'Where are you from', extra: ['in', 'is', 'I'], tr: l('Шумо аз куҷо ҳастед', 'Откуда вы') },
            { k: 'pick', q: l('Ман дар Хуҷанд зиндагӣ мекунам.', 'Я живу в Худжанде.'), opts: ['I am Khujand.', 'I live in Khujand.', 'I from Khujand.'], ans: 1 },
            { k: 'build', q: l('Ӯ (зан) аз Тоҷикистон аст.', 'Она из Таджикистана.'), ans: 'She is from Tajikistan', extra: ['He', 'in', 'am'] },
            { k: 'speak', en: 'I am from Tajikistan.', tr: l('Ман аз Тоҷикистон ҳастам.', 'Я из Таджикистана.') },
            { k: 'speak', en: 'Where are you from?', tr: l('Шумо аз куҷо ҳастед?', 'Откуда вы?') },
          ],
        },
        {
          id: 'u1l5',
          title: l('Рақамҳо 1–10', 'Числа 1–10'),
          ex: [
            { k: 'new', en: 'one, two, three', tr: l('як, ду, се', 'один, два, три'), pic: '1️⃣' },
            { k: 'new', en: 'four, five, six', tr: l('чор, панҷ, шаш', 'четыре, пять, шесть'), pic: '5️⃣' },
            { k: 'match', pairs: [['one', l('1', '1')], ['two', l('2', '2')], ['three', l('3', '3')], ['four', l('4', '4')], ['five', l('5', '5')]] },
            { k: 'new', en: 'seven, eight, nine, ten', tr: l('ҳафт, ҳашт, нӯҳ, даҳ', 'семь, восемь, девять, десять'), pic: '🔟' },
            { k: 'choose', en: 'seven', opts: [l('5', '5'), l('7', '7'), l('9', '9')], ans: 1 },
            { k: 'pick', q: l('3', '3'), opts: ['tree', 'three', 'ten'], ans: 1 },
            { k: 'match', pairs: [['six', l('6', '6')], ['seven', l('7', '7')], ['eight', l('8', '8')], ['nine', l('9', '9')], ['ten', l('10', '10')]] },
            {
              k: 'tip',
              title: l('Синну сол', 'Возраст'),
              body: l(
                'Синну солро бо феъли «to be» мегӯянд: «I am ten» (ман даҳсола ҳастам). Пурра: «I am ten years old».',
                'В русском «мне десять лет», а в английском — «я есть десять»: «I am ten» или полностью «I am ten years old». Не говорите «I have ten years».',
              ),
              examples: [
                ['I am ten years old.', l('Ман даҳсола ҳастам.', 'Мне десять лет.')],
                ['How old are you?', l('Шумо чандсола ҳастед?', 'Сколько вам лет?')],
              ],
            },
            { k: 'build', q: l('Ман даҳсола ҳастам.', 'Мне десять лет.'), ans: 'I am ten years old', extra: ['have', 'two', 'is'] },
            { k: 'listen', ans: 'She is eight', extra: ['He', 'nine', 'am'], tr: l('Ӯ ҳаштсола аст', 'Ей восемь') },
            { k: 'fill', before: 'He', after: 'nine years old.', opts: ['have', 'is', 'are'], ans: 1, tr: l('Ӯ нӯҳсола аст.', 'Ему девять лет.') },
            { k: 'speak', en: 'I am ten years old.', tr: l('Ман даҳсола ҳастам.', 'Мне десять лет.') },
          ],
        },
      ],
    },
    {
      id: 'u2',
      level: 'A1',
      color: '#7a5af5',
      title: l('Оила', 'Семья'),
      desc: l('Дар бораи оилаи худ гап занед', 'Расскажите о своей семье'),
      lessons: [
        {
          id: 'u2l1',
          title: l('Модар ва падар', 'Мама и папа'),
          ex: [
            { k: 'new', en: 'mother', tr: l('модар', 'мама, мать'), pic: '👩' },
            { k: 'new', en: 'father', tr: l('падар', 'папа, отец'), pic: '👨' },
            { k: 'new', en: 'This is my mother.', tr: l('Ин модари ман аст.', 'Это моя мама.'), pic: '👉' },
            {
              k: 'tip',
              title: l('This is…', 'This is…'),
              body: l(
                '«This is …» яъне «ин … аст». Бо он одамонро муаррифӣ мекунанд. «my» (-и ман) пеш аз калима меояд: «my mother» = «модари ман».',
                '«This is …» — «это …». Так представляют людей. В английском «my» не меняется по родам: my mother, my father, my brother.',
              ),
              examples: [['This is my father.', l('Ин падари ман аст.', 'Это мой папа.')]],
            },
            { k: 'build', q: l('Ин падари ман аст.', 'Это мой папа.'), ans: 'This is my father', extra: ['mother', 'am', 'your'] },
            { k: 'new', en: 'brother', tr: l('бародар', 'брат'), pic: '👦' },
            { k: 'new', en: 'sister', tr: l('хоҳар', 'сестра'), pic: '👧' },
            { k: 'new', en: 'family', tr: l('оила', 'семья'), pic: '👨‍👩‍👧‍👦' },
            { k: 'match', pairs: [['mother', l('модар', 'мама')], ['father', l('падар', 'папа')], ['brother', l('бародар', 'брат')], ['sister', l('хоҳар', 'сестра')], ['family', l('оила', 'семья')]] },
            { k: 'pick', q: l('Ин хоҳари ман аст.', 'Это моя сестра.'), opts: ['This is my sister.', 'This is my brother.', 'This my sister is.'], ans: 0 },
            { k: 'listen', ans: 'This is my brother', extra: ['sister', 'am', 'your'], tr: l('Ин бародари ман аст', 'Это мой брат') },
            { k: 'speak', en: 'This is my family.', tr: l('Ин оилаи ман аст.', 'Это моя семья.') },
          ],
        },
        {
          id: 'u2l2',
          title: l('have ва has', 'have и has'),
          ex: [
            { k: 'new', en: 'I have a brother.', tr: l('Ман як бародар дорам.', 'У меня есть брат.'), pic: '👦' },
            {
              k: 'tip',
              title: l('have / has', 'have / has'),
              body: l(
                '«have» яъне «доштан». Бо I, you, we, they → have; бо he, she, it → has. Шумораи зиёдро бо -s месозанд: sister → sisters.',
                'В русском «у меня есть», а в английском «я имею»: I have. С he, she, it → has. Множественное число: sister → sisters.',
              ),
              examples: [
                ['She has two sisters.', l('Ӯ ду хоҳар дорад.', 'У неё две сестры.')],
                ['We have a big family.', l('Мо оилаи калон дорем.', 'У нас большая семья.')],
              ],
            },
            { k: 'fill', before: 'I', after: 'two brothers.', opts: ['have', 'has', 'am'], ans: 0, tr: l('Ман ду бародар дорам.', 'У меня два брата.') },
            { k: 'fill', before: 'She', after: 'a sister.', opts: ['have', 'has', 'is'], ans: 1, tr: l('Ӯ як хоҳар дорад.', 'У неё есть сестра.') },
            { k: 'build', q: l('Ӯ (мард) се хоҳар дорад.', 'У него три сестры.'), ans: 'He has three sisters', extra: ['have', 'She', 'is'] },
            { k: 'pick', q: l('Ман як бародар дорам.', 'У меня есть брат.'), opts: ['I has a brother.', 'I have a brother.', 'I am a brother.'], ans: 1 },
            { k: 'listen', ans: 'We have a big family', extra: ['has', 'is', 'small'], tr: l('Мо оилаи калон дорем', 'У нас большая семья') },
            { k: 'speak', en: 'I have two sisters.', tr: l('Ман ду хоҳар дорам.', 'У меня две сестры.') },
          ],
        },
      ],
    },
  ],
}

export const ALL_LESSONS = EN.units.flatMap((u) => u.lessons)
