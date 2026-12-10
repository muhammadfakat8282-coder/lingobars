import type { Course, L } from '../types'
import { A1_MORE } from './en_a1b'
import { A2 } from './en_a2'
import { B1 } from './en_b1'
import { B2, READING_B2 } from './en_b2'
import { READING } from './en_read'
import { B1_MORE } from './en_b1x'
import { B2_MORE } from './en_b2x'
import { C1, READING_C1 } from './en_c1'
import { C1_MORE } from './en_c1x'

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
        {
          id: 'u2l3',
          title: l('Калон ва хурд', 'Большой и маленький'),
          ex: [
            { k: 'new', en: 'big', tr: l('калон', 'большой'), pic: '🐘' },
            { k: 'new', en: 'small', tr: l('хурд', 'маленький'), pic: '🐭' },
            { k: 'new', en: 'old', tr: l('пир, кӯҳна', 'старый'), pic: '👴' },
            { k: 'new', en: 'young', tr: l('ҷавон', 'молодой'), pic: '🧒' },
            {
              k: 'tip',
              title: l('Сифат пеш аз исм', 'Прилагательное перед словом'),
              body: l(
                'Дар англисӣ сифат пеш аз исм меояд: «a big family» (оилаи калон). Дар тоҷикӣ баръакс: аввал исм, баъд сифат. Сифат ҳеҷ гоҳ шакли худро иваз намекунад.',
                'Как и в русском, прилагательное стоит перед словом: «a big family» (большая семья). Но в английском оно никогда не меняется по родам и числам: big family, big house, big brothers.',
              ),
              examples: [
                ['I have a big family.', l('Ман оилаи калон дорам.', 'У меня большая семья.')],
                ['My brother is young.', l('Бародари ман ҷавон аст.', 'Мой брат молодой.')],
              ],
            },
            { k: 'build', q: l('Ман оилаи калон дорам.', 'У меня большая семья.'), ans: 'I have a big family', extra: ['small', 'has', 'is'] },
            { k: 'fill', before: 'My sister', after: 'young.', opts: ['am', 'is', 'are'], ans: 1, tr: l('Хоҳари ман ҷавон аст.', 'Моя сестра молодая.') },
            { k: 'new', en: 'grandmother', tr: l('бибӣ, модаркалон', 'бабушка'), pic: '👵' },
            { k: 'new', en: 'grandfather', tr: l('бобо, падаркалон', 'дедушка'), pic: '👴' },
            { k: 'pick', q: l('Бобои ман пир аст.', 'Мой дедушка старый.'), opts: ['My grandfather old.', 'My grandfather is old.', 'My old is grandfather.'], ans: 1 },
            { k: 'fill', before: 'We have a', after: 'family.', opts: ['big', 'old', 'young'], ans: 0, tr: l('Мо оилаи калон дорем.', 'У нас большая семья.') },
            { k: 'match', pairs: [['big', l('калон', 'большой')], ['small', l('хурд', 'маленький')], ['old', l('пир', 'старый')], ['young', l('ҷавон', 'молодой')], ['grandmother', l('бибӣ', 'бабушка')]] },
            { k: 'listen', ans: 'My sister is young', extra: ['old', 'are', 'brother'], tr: l('Хоҳари ман ҷавон аст', 'Моя сестра молодая') },
            { k: 'speak', en: 'I have a big family.', tr: l('Ман оилаи калон дорам.', 'У меня большая семья.') },
          ],
        },
      ],
    },
    {
      id: 'u3',
      level: 'A1',
      color: '#e8833a',
      title: l('Хӯрок ва нӯшокӣ', 'Еда и напитки'),
      desc: l('Хӯрок фармоиш додан ва гуфтан, ки чиро дӯст медоред', 'Заказывать еду и говорить, что вы любите'),
      lessons: [
        {
          id: 'u3l1',
          title: l('Нон ва чой', 'Хлеб и чай'),
          ex: [
            { k: 'new', en: 'bread', tr: l('нон', 'хлеб'), pic: '🍞' },
            { k: 'new', en: 'water', tr: l('об', 'вода'), pic: '💧' },
            { k: 'new', en: 'tea', tr: l('чой', 'чай'), pic: '🍵' },
            { k: 'choose', en: 'tea', opts: [l('нон', 'хлеб'), l('об', 'вода'), l('чой', 'чай')], ans: 2 },
            { k: 'new', en: 'apple', tr: l('себ', 'яблоко'), pic: '🍎' },
            { k: 'new', en: 'meat', tr: l('гӯшт', 'мясо'), pic: '🍖' },
            { k: 'new', en: 'egg', tr: l('тухм', 'яйцо'), pic: '🥚' },
            { k: 'pick', q: l('об', 'вода'), opts: ['bread', 'water', 'meat'], ans: 1 },
            {
              k: 'tip',
              title: l('a ва an', 'a и an'),
              body: l(
                'Пеш аз як чизи ҳисобшаванда «a» мегузоранд: a sister. Агар калима бо садои садонок (a, e, i, o, u) сар шавад, «an» мегӯянд: an apple, an egg. Пеш аз об, нон ва гӯшт «a» намегузоранд, чунки онҳоро намешуморем.',
                'В русском артиклей нет, а в английском перед одним предметом ставят «a»: a sister. Если слово начинается с гласного звука (a, e, i, o, u) — «an»: an apple, an egg. Перед водой, хлебом и мясом «a» не ставят: их не считают поштучно.',
              ),
              examples: [
                ['I have an apple.', l('Ман як себ дорам.', 'У меня есть яблоко.')],
                ['She has a sister.', l('Ӯ як хоҳар дорад.', 'У неё есть сестра.')],
              ],
            },
            { k: 'fill', before: 'I have', after: 'apple.', opts: ['a', 'an', 'the'], ans: 1, tr: l('Ман як себ дорам.', 'У меня есть яблоко.') },
            { k: 'fill', before: 'I have', after: 'sister.', opts: ['a', 'an', 'is'], ans: 0, tr: l('Ман як хоҳар дорам.', 'У меня есть сестра.') },
            { k: 'fill', before: 'She has', after: 'egg.', opts: ['a', 'an', 'is'], ans: 1, tr: l('Ӯ як тухм дорад.', 'У неё есть яйцо.') },
            { k: 'match', pairs: [['bread', l('нон', 'хлеб')], ['water', l('об', 'вода')], ['tea', l('чой', 'чай')], ['apple', l('себ', 'яблоко')], ['meat', l('гӯшт', 'мясо')]] },
            { k: 'listen', ans: 'I have an apple', extra: ['a', 'has', 'water'], tr: l('Ман як себ дорам', 'У меня есть яблоко') },
            { k: 'speak', en: 'Bread and tea, please.', tr: l('Нон ва чой, лутфан.', 'Хлеб и чай, пожалуйста.') },
          ],
        },
        {
          id: 'u3l2',
          title: l('Дӯст медорам', 'Я люблю'),
          ex: [
            { k: 'new', en: 'I like tea.', tr: l('Ман чойро дӯст медорам.', 'Я люблю чай.'), pic: '😋' },
            { k: 'new', en: 'I want water.', tr: l('Ман об мехоҳам.', 'Я хочу воды.'), pic: '🥤' },
            { k: 'new', en: "I don't like meat.", tr: l('Ман гӯштро дӯст намедорам.', 'Я не люблю мясо.'), pic: '🙅' },
            { k: 'new', en: 'milk', tr: l('шир', 'молоко'), pic: '🥛' },
            {
              k: 'tip',
              title: l("like, likes, don't", "like, likes, don't"),
              body: l(
                "Бо he, she, it ба феъл -s илова мешавад: I like → She likes. Барои инкор пеш аз феъл «don't» мегузоранд: I don't like. Бо he, she, it — «doesn't», ва он гоҳ -s намеояд: She doesn't like milk.",
                "С he, she, it к глаголу добавляется -s: I like → She likes. Отрицание — «don't» перед глаголом: I don't like. С he, she, it — «doesn't», и тогда -s уже не нужно: She doesn't like milk.",
              ),
              examples: [
                ['She likes tea.', l('Ӯ чойро дӯст медорад.', 'Она любит чай.')],
                ["He doesn't like milk.", l('Ӯ ширро дӯст намедорад.', 'Он не любит молоко.')],
              ],
            },
            { k: 'fill', before: 'She', after: 'tea.', opts: ['like', 'likes', 'is'], ans: 1, tr: l('Ӯ чойро дӯст медорад.', 'Она любит чай.') },
            { k: 'fill', before: 'I', after: 'like milk.', opts: ["don't", "doesn't", 'not'], ans: 0, tr: l('Ман ширро дӯст намедорам.', 'Я не люблю молоко.') },
            { k: 'fill', before: 'He', after: 'like apples.', opts: ["don't", "doesn't", "isn't"], ans: 1, tr: l('Ӯ себро дӯст намедорад.', 'Он не любит яблоки.') },
            { k: 'build', q: l('Ман ширро дӯст намедорам.', 'Я не люблю молоко.'), ans: "I don't like milk", extra: ["doesn't", 'likes', 'want'] },
            { k: 'pick', q: l('Ӯ (зан) чойро дӯст медорад.', 'Она любит чай.'), opts: ['She like tea.', 'She is like tea.', 'She likes tea.'], ans: 2 },
            { k: 'listen', ans: 'I want water please', extra: ['likes', 'tea', "don't"], tr: l('Ман об мехоҳам, лутфан', 'Я хочу воды, пожалуйста') },
            { k: 'build', q: l('Ӯ (мард) гӯштро дӯст медорад.', 'Он любит мясо.'), ans: 'He likes meat', extra: ['like', "don't", 'milk'] },
            { k: 'speak', en: 'I like tea and bread.', tr: l('Ман чой ва нонро дӯст медорам.', 'Я люблю чай и хлеб.') },
          ],
        },
        {
          id: 'u3l3',
          title: l('Дар қаҳвахона', 'В кафе'),
          ex: [
            { k: 'new', en: 'coffee', tr: l('қаҳва', 'кофе'), pic: '☕' },
            { k: 'new', en: 'juice', tr: l('шарбат', 'сок'), pic: '🧃' },
            { k: 'new', en: 'Can I have a coffee, please?', tr: l('Як қаҳва гирифта метавонам, лутфан?', 'Можно мне кофе, пожалуйста?'), pic: '🙋' },
            {
              k: 'tip',
              title: l('Хушмуомила пурсидан', 'Как вежливо попросить'),
              body: l(
                '«I want coffee» каме дағал садо медиҳад. Дар қаҳвахона ва мағоза мегӯянд: «Can I have …, please?» (… гирифта метавонам, лутфан?). Калимаи «please» ҳар хоҳишро хушмуомила мекунад.',
                '«I want coffee» звучит грубовато. В кафе и магазине говорят: «Can I have …, please?» (можно мне …, пожалуйста?). Слово «please» делает любую просьбу вежливой.',
              ),
              examples: [
                ['Can I have a tea, please?', l('Як чой гирифта метавонам, лутфан?', 'Можно мне чай, пожалуйста?')],
                ['Can I have water, please?', l('Об гирифта метавонам, лутфан?', 'Можно мне воды, пожалуйста?')],
              ],
            },
            { k: 'new', en: 'How much is it?', tr: l('Ин чанд пул аст?', 'Сколько это стоит?'), pic: '💵' },
            { k: 'choose', en: 'How much is it?', opts: [l('Ин чист?', 'Что это?'), l('Ин чанд пул аст?', 'Сколько это стоит?'), l('Шумо кистед?', 'Кто вы?')], ans: 1 },
            { k: 'new', en: 'Here you are.', tr: l('Марҳамат, гиред.', 'Вот, пожалуйста.'), pic: '🤲' },
            { k: 'build', q: l('Як шарбат гирифта метавонам, лутфан?', 'Можно мне сок, пожалуйста?'), ans: 'Can I have a juice please', extra: ['want', 'an', 'is'] },
            { k: 'pick', q: l('Марҳамат, гиред.', 'Вот, пожалуйста.'), opts: ['Thank you.', 'Here you are.', 'How much?'], ans: 1 },
            { k: 'match', pairs: [['coffee', l('қаҳва', 'кофе')], ['juice', l('шарбат', 'сок')], ['water', l('об', 'вода')], ['tea', l('чой', 'чай')], ['milk', l('шир', 'молоко')]] },
            { k: 'listen', ans: 'Can I have a tea please', extra: ['want', 'an', 'coffee'], tr: l('Як чой гирифта метавонам, лутфан', 'Можно мне чай, пожалуйста') },
            { k: 'speak', en: 'Can I have a coffee, please?', tr: l('Як қаҳва гирифта метавонам, лутфан?', 'Можно мне кофе, пожалуйста?') },
            { k: 'speak', en: 'How much is it?', tr: l('Ин чанд пул аст?', 'Сколько это стоит?') },
          ],
        },
        {
          id: 'u3l4',
          title: l('Наҳорӣ', 'Завтрак'),
          ex: [
            { k: 'new', en: 'breakfast', tr: l('наҳорӣ', 'завтрак'), pic: '🍳' },
            { k: 'new', en: 'lunch', tr: l('хӯроки нисфирӯзӣ', 'обед'), pic: '🥗' },
            { k: 'new', en: 'dinner', tr: l('хӯроки шом', 'ужин'), pic: '🍲' },
            { k: 'new', en: 'I eat bread for breakfast.', tr: l('Ман ба наҳорӣ нон мехӯрам.', 'Я ем хлеб на завтрак.'), pic: '🍞' },
            { k: 'new', en: 'We drink tea every day.', tr: l('Мо ҳар рӯз чой менӯшем.', 'Мы пьём чай каждый день.'), pic: '🫖' },
            {
              k: 'tip',
              title: l('Ҳар рӯз: eat, drinks', 'Каждый день: eat, drinks'),
              body: l(
                'Барои кори ҳаррӯза феъл дар шакли оддӣ меояд: I eat, we drink, they eat. Бо he, she, it боз -s илова мешавад: He eats, she drinks. «every day» (ҳар рӯз) одатан дар охири ҷумла меояд.',
                'Для привычных действий глагол стоит в простой форме: I eat, we drink, they eat. С he, she, it снова добавляется -s: He eats, she drinks. «every day» (каждый день) обычно ставят в конец.',
              ),
              examples: [
                ['He eats meat for dinner.', l('Ӯ ба хӯроки шом гӯшт мехӯрад.', 'Он ест мясо на ужин.')],
                ['They drink juice every day.', l('Онҳо ҳар рӯз шарбат менӯшанд.', 'Они пьют сок каждый день.')],
              ],
            },
            { k: 'fill', before: 'He', after: 'bread for breakfast.', opts: ['eat', 'eats', 'is'], ans: 1, tr: l('Ӯ ба наҳорӣ нон мехӯрад.', 'Он ест хлеб на завтрак.') },
            { k: 'fill', before: 'They', after: 'tea every day.', opts: ['drink', 'drinks', 'is'], ans: 0, tr: l('Онҳо ҳар рӯз чой менӯшанд.', 'Они пьют чай каждый день.') },
            { k: 'build', q: l('Ӯ (мард) ҳар рӯз шир менӯшад.', 'Он пьёт молоко каждый день.'), ans: 'He drinks milk every day', extra: ['drink', 'eats', 'is'] },
            { k: 'match', pairs: [['breakfast', l('наҳорӣ', 'завтрак')], ['lunch', l('хӯроки нисфирӯзӣ', 'обед')], ['dinner', l('хӯроки шом', 'ужин')], ['eat', l('хӯрдан', 'есть')], ['drink', l('нӯшидан', 'пить')]] },
            { k: 'pick', q: l('Мо ҳар рӯз чой менӯшем.', 'Мы пьём чай каждый день.'), opts: ['We drinks tea every day.', 'We drink tea every day.', 'We every day tea drink.'], ans: 1 },
            { k: 'listen', ans: 'We eat meat for dinner', extra: ['lunch', 'eats', 'drink'], tr: l('Мо ба хӯроки шом гӯшт мехӯрем', 'Мы едим мясо на ужин') },
            { k: 'speak', en: 'I eat bread for breakfast.', tr: l('Ман ба наҳорӣ нон мехӯрам.', 'Я ем хлеб на завтрак.') },
          ],
        },
      ],
    },
    ...A1_MORE,
    ...A2,
    ...B1,
    ...B2,
    ...C1,
  ],
}

// B1, B2 and C1 units get their mistakes and conversation lessons; each unit ends with its optional reading lesson.
for (const u of EN.units) {
  const more = B1_MORE[u.id] ?? B2_MORE[u.id] ?? C1_MORE[u.id]
  if (more) u.lessons = [...u.lessons, ...more]
  const r = READING[u.id] ?? READING_B2[u.id] ?? READING_C1[u.id]
  if (r) u.lessons = [...u.lessons, r]
}

export const ALL_LESSONS = EN.units.flatMap((u) => u.lessons)
