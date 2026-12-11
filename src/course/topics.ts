import type { Ex, L, Lesson } from '../types'
import { TOPICS_2 } from './topics_b'
import { TOPICS_3 } from './topics_c'
import { TOPICS_4 } from './topics_d'
import { TOPICS_5 } from './topics_e'
import { TOPICS_6 } from './topics_f'
import { TOPICS_7 } from './topics_g'
import { TOPICS_8 } from './topics_h'
import { TOPICS_9 } from './topics_i'
import { TOPICS_10 } from './topics_j'
import { TOPICS_11 } from './topics_k'
import { TOPICS_12 } from './topics_l'
import { TOPICS_13 } from './topics_m'
import { ZH_TOPICS_1 } from './zh_topics_a'
import { ZH_TOPICS_2 } from './zh_topics_b'
import { ZH_TOPICS_3 } from './zh_topics_c'
import { ZH_TOPICS_4 } from './zh_topics_d'
import { ZH_TOPICS_5 } from './zh_topics_e'

/** A word of a vocabulary topic, with an example sentence that shows it in use. */
export type TWord = { en: string; pic: string; tr: L; ex: string; exTr: L }
export type Topic = { id: string; level: string; color: string; pic: string; title: L; words: TWord[] }

const l = (tg: string, ru: string): L => ({ tg, ru })
const w = (en: string, pic: string, tg: string, ru: string, ex: string, exTg: string, exRu: string): TWord => ({ en, pic, tr: l(tg, ru), ex, exTr: l(exTg, exRu) })

/** Words per lesson: two groups of four, each practised before the next group comes. */
export const PER_LESSON = 8

const TOPICS_1: Topic[] = [
  {
    id: 'food',
    level: 'A1',
    color: '#e8833a',
    pic: '🥕',
    title: l('Мева, сабзавот ва хӯрок', 'Фрукты, овощи и еда'),
    words: [
      w('banana', '🍌', 'банан', 'банан', 'I eat a banana every morning.', 'Ман ҳар саҳар як банан мехӯрам.', 'Я ем банан каждое утро.'),
      w('orange', '🍊', 'афлесун', 'апельсин', 'This orange is very sweet.', 'Ин афлесун хеле ширин аст.', 'Этот апельсин очень сладкий.'),
      w('grapes', '🍇', 'ангур', 'виноград', 'We grow grapes in our garden.', 'Мо дар боғамон ангур мепарварем.', 'Мы выращиваем виноград в саду.'),
      w('melon', '🍈', 'харбуза', 'дыня', 'Tajik melons are famous.', 'Харбузаҳои тоҷикӣ машҳуранд.', 'Таджикские дыни знамениты.'),
      w('watermelon', '🍉', 'тарбуз', 'арбуз', 'In summer we eat watermelon.', 'Тобистон мо тарбуз мехӯрем.', 'Летом мы едим арбуз.'),
      w('apricot', '🍑', 'зардолу', 'абрикос', 'My grandmother has an apricot tree.', 'Модаркалонам дарахти зардолу дорад.', 'У бабушки есть абрикосовое дерево.'),
      w('cherries', '🍒', 'гелос', 'черешня', 'These cherries are from the market.', 'Ин гелос аз бозор аст.', 'Эта черешня с рынка.'),
      w('lemon', '🍋', 'лиму', 'лимон', 'I drink tea with lemon.', 'Ман чойро бо лиму менӯшам.', 'Я пью чай с лимоном.'),
      w('potato', '🥔', 'картошка', 'картофель', 'We need potatoes for the soup.', 'Барои шӯрбо ба мо картошка лозим аст.', 'Для супа нам нужна картошка.'),
      w('tomato', '🍅', 'помидор', 'помидор', 'The salad has tomatoes and cucumbers.', 'Дар салат помидор ва бодиринг ҳаст.', 'В салате есть помидоры и огурцы.'),
      w('cucumber', '🥒', 'бодиринг', 'огурец', 'Cut the cucumber, please.', 'Лутфан, бодирингро буред.', 'Нарежь, пожалуйста, огурец.'),
      w('onion', '🧅', 'пиёз', 'лук', 'There is a lot of onion in plov.', 'Дар палав пиёзи бисёр ҳаст.', 'В плове много лука.'),
      w('carrot', '🥕', 'сабзӣ', 'морковь', 'Carrots are good for your eyes.', 'Сабзӣ барои чашм фоиданок аст.', 'Морковь полезна для глаз.'),
      w('garlic', '🧄', 'сирпиёз', 'чеснок', "I don't like garlic.", 'Ман сирпиёзро дӯст намедорам.', 'Я не люблю чеснок.'),
      w('cabbage', '🥬', 'карам', 'капуста', 'Cabbage is cheap in winter.', 'Зимистон карам арзон аст.', 'Зимой капуста дешёвая.'),
      w('pepper', '🌶️', 'қаламфур', 'перец', 'This pepper is very hot.', 'Ин қаламфур хеле тунд аст.', 'Этот перец очень острый.'),
      w('rice', '🍚', 'биринҷ', 'рис', 'We cook rice every day.', 'Мо ҳар рӯз биринҷ мепазем.', 'Мы готовим рис каждый день.'),
      w('soup', '🍲', 'шӯрбо', 'суп', 'This soup is too hot.', 'Ин шӯрбо хеле гарм аст.', 'Этот суп слишком горячий.'),
      w('salad', '🥗', 'салат', 'салат', 'I make a salad for dinner.', 'Ман барои хӯроки шом салат тайёр мекунам.', 'Я делаю салат на ужин.'),
      w('cheese', '🧀', 'панир', 'сыр', 'Do you like cheese?', 'Шумо панирро дӯст медоред?', 'Ты любишь сыр?'),
      w('butter', '🧈', 'равғани маска', 'сливочное масло', 'I put butter on my bread.', 'Ман ба нон равғани маска мемолам.', 'Я намазываю масло на хлеб.'),
      w('sugar', '🍬', 'шакар', 'сахар', 'I drink tea without sugar.', 'Ман чойро бе шакар менӯшам.', 'Я пью чай без сахара.'),
      w('salt', '🧂', 'намак', 'соль', 'Pass me the salt, please.', 'Лутфан, намакро ба ман диҳед.', 'Передай мне, пожалуйста, соль.'),
      w('chicken', '🍗', 'гӯшти мурғ', 'курица (мясо)', 'I like chicken with rice.', 'Ман гӯшти мурғро бо биринҷ дӯст медорам.', 'Я люблю курицу с рисом.'),
    ],
  },
  {
    id: 'animals',
    level: 'A1',
    color: '#2e9d5b',
    pic: '🐆',
    title: l('Ҳайвонот', 'Животные'),
    words: [
      w('dog', '🐕', 'саг', 'собака', 'Our dog is big and white.', 'Саги мо калон ва сафед аст.', 'Наша собака большая и белая.'),
      w('cat', '🐈', 'гурба', 'кошка', 'The cat is sleeping on the bed.', 'Гурба дар болои кат хоб аст.', 'Кошка спит на кровати.'),
      w('horse', '🐎', 'асп', 'лошадь', 'My grandfather has a horse.', 'Бобоям асп дорад.', 'У моего дедушки есть лошадь.'),
      w('cow', '🐄', 'гов', 'корова', 'The cow gives milk.', 'Гов шир медиҳад.', 'Корова даёт молоко.'),
      w('sheep', '🐑', 'гӯсфанд', 'овца', 'There are many sheep in the mountains.', 'Дар кӯҳҳо гӯсфандони бисёр ҳастанд.', 'В горах много овец.'),
      w('goat', '🐐', 'буз', 'коза', 'The goat is in the garden.', 'Буз дар боғ аст.', 'Коза в саду.'),
      w('hen', '🐔', 'мурғ (парранда)', 'курица (птица)', 'Our hen gives us eggs.', 'Мурғи мо ба мо тухм медиҳад.', 'Наша курица несёт нам яйца.'),
      w('donkey', '🫏', 'хар', 'осёл', 'The donkey carries heavy bags.', 'Хар халтаҳои вазнинро мебарад.', 'Осёл возит тяжёлые мешки.'),
      w('bird', '🐦', 'парранда', 'птица', 'A bird is singing in the tree.', 'Паррандае дар дарахт месарояд.', 'На дереве поёт птица.'),
      w('fish', '🐟', 'моҳӣ', 'рыба', 'We eat fish on Fridays.', 'Мо рӯзҳои ҷумъа моҳӣ мехӯрем.', 'По пятницам мы едим рыбу.'),
      w('mouse', '🐭', 'муш', 'мышь', 'The cat is looking at a mouse.', 'Гурба ба муш нигоҳ мекунад.', 'Кошка смотрит на мышь.'),
      w('rabbit', '🐇', 'харгӯш', 'кролик, заяц', 'The rabbit has long ears.', 'Харгӯш гӯшҳои дароз дорад.', 'У кролика длинные уши.'),
      w('bear', '🐻', 'хирс', 'медведь', 'Bears sleep in winter.', 'Хирсҳо зимистон хоб мераванд.', 'Медведи спят зимой.'),
      w('wolf', '🐺', 'гург', 'волк', 'A wolf lives in the forest.', 'Гург дар ҷангал зиндагӣ мекунад.', 'Волк живёт в лесу.'),
      w('fox', '🦊', 'рӯбоҳ', 'лиса', 'The fox has a beautiful tail.', 'Рӯбоҳ думи зебо дорад.', 'У лисы красивый хвост.'),
      w('eagle', '🦅', 'уқоб', 'орёл', 'An eagle flies high in the sky.', 'Уқоб дар осмон баланд мепарад.', 'Орёл летает высоко в небе.'),
      w('lion', '🦁', 'шер', 'лев', 'The lion is the king of animals.', 'Шер подшоҳи ҳайвонот аст.', 'Лев — царь зверей.'),
      w('tiger', '🐅', 'паланг', 'тигр', 'A tiger is a very big cat.', 'Паланг гурбаи хеле калон аст.', 'Тигр — очень большая кошка.'),
      w('elephant', '🐘', 'фил', 'слон', 'The elephant is very heavy.', 'Фил хеле вазнин аст.', 'Слон очень тяжёлый.'),
      w('monkey', '🐒', 'маймун', 'обезьяна', 'The monkey is eating a banana.', 'Маймун банан мехӯрад.', 'Обезьяна ест банан.'),
      w('snake', '🐍', 'мор', 'змея', 'I am afraid of snakes.', 'Ман аз мор метарсам.', 'Я боюсь змей.'),
      w('camel', '🐫', 'шутур', 'верблюд', 'A camel can walk for days without water.', 'Шутур рӯзҳо бе об роҳ гашта метавонад.', 'Верблюд может много дней идти без воды.'),
      w('snow leopard', '🐆', 'барс', 'снежный барс', 'The snow leopard lives in the Pamirs.', 'Барс дар Помир зиндагӣ мекунад.', 'Снежный барс живёт на Памире.'),
      w('animal', '🐾', 'ҳайвон', 'животное', 'What is your favourite animal?', 'Ҳайвони дӯстдоштаи шумо кадом аст?', 'Какое твоё любимое животное?'),
    ],
  },
  {
    id: 'time',
    level: 'A1',
    color: '#3a86e8',
    pic: '📅',
    title: l('Вақт ва моҳҳо', 'Время и месяцы'),
    words: [
      w('January', '❄️', 'январ', 'январь', 'January is the coldest month.', 'Январ сардтарин моҳ аст.', 'Январь — самый холодный месяц.'),
      w('February', '🌨️', 'феврал', 'февраль', 'February is a short month.', 'Феврал моҳи кӯтоҳ аст.', 'Февраль — короткий месяц.'),
      w('March', '🌷', 'март', 'март', 'Navruz is in March.', 'Наврӯз дар моҳи март аст.', 'Навруз — в марте.'),
      w('April', '🌸', 'апрел', 'апрель', 'My birthday is in April.', 'Зодрӯзи ман дар моҳи апрел аст.', 'Мой день рождения в апреле.'),
      w('May', '🌼', 'май', 'май', 'In May it is warm and sunny.', 'Дар моҳи май ҳаво гарм ва офтобӣ аст.', 'В мае тепло и солнечно.'),
      w('June', '☀️', 'июн', 'июнь', 'The summer holidays start in June.', 'Таътили тобистона дар моҳи июн сар мешавад.', 'Летние каникулы начинаются в июне.'),
      w('month', '🗓️', 'моҳ', 'месяц', 'There are twelve months in a year.', 'Дар як сол дувоздаҳ моҳ ҳаст.', 'В году двенадцать месяцев.'),
      w('year', '📆', 'сол', 'год', 'I am twenty years old.', 'Ман бистсолаам.', 'Мне двадцать лет.'),
      w('July', '🏖️', 'июл', 'июль', 'July is very hot in Dushanbe.', 'Дар Душанбе моҳи июл хеле гарм аст.', 'В июле в Душанбе очень жарко.'),
      w('August', '🍉', 'август', 'август', 'We go to the mountains in August.', 'Мо дар моҳи август ба кӯҳ меравем.', 'В августе мы ездим в горы.'),
      w('September', '🏫', 'сентябр', 'сентябрь', 'School starts in September.', 'Мактаб дар моҳи сентябр сар мешавад.', 'Школа начинается в сентябре.'),
      w('October', '🍁', 'октябр', 'октябрь', 'In October the leaves are yellow.', 'Дар моҳи октябр баргҳо зард мешаванд.', 'В октябре листья жёлтые.'),
      w('November', '🌧️', 'ноябр', 'ноябрь', 'November is often rainy.', 'Ноябр аксар вақт боронӣ аст.', 'Ноябрь часто дождливый.'),
      w('December', '🎆', 'декабр', 'декабрь', 'December is the last month of the year.', 'Декабр моҳи охири сол аст.', 'Декабрь — последний месяц года.'),
      w('week', '📅', 'ҳафта', 'неделя', 'A week has seven days.', 'Ҳафта ҳафт рӯз дорад.', 'В неделе семь дней.'),
      w('day', '🌞', 'рӯз', 'день', 'Have a nice day!', 'Рӯзатон хуш бошад!', 'Хорошего дня!'),
      w('hour', '🕐', 'соат (60 дақиқа)', 'час', 'The lesson is one hour long.', 'Дарс як соат давом мекунад.', 'Урок длится один час.'),
      w('minute', '⏱️', 'дақиқа', 'минута', 'Wait a minute, please.', 'Лутфан, як дақиқа сабр кунед.', 'Подождите минутку, пожалуйста.'),
      w("o'clock", '🕒', 'соат (дақиқ)', 'ровно … часов', "It's three o'clock.", 'Соат се аст.', 'Сейчас три часа.'),
      w('afternoon', '🌇', 'баъд аз зуҳр', 'день, после обеда', 'I work in the afternoon.', 'Ман баъд аз зуҳр кор мекунам.', 'Я работаю после обеда.'),
      w('midnight', '🕛', 'нисфи шаб', 'полночь', 'The shop is open until midnight.', 'Мағоза то нисфи шаб кушода аст.', 'Магазин открыт до полуночи.'),
      w('weekend', '🛋️', 'рӯзҳои истироҳат', 'выходные', 'What do you do at the weekend?', 'Дар рӯзҳои истироҳат чӣ кор мекунед?', 'Что ты делаешь в выходные?'),
      w('birthday', '🎂', 'зодрӯз', 'день рождения', 'Happy birthday!', 'Зодрӯзатон муборак!', 'С днём рождения!'),
      w('holiday', '🎉', 'ид; таътил', 'праздник; каникулы', 'Navruz is my favourite holiday.', 'Наврӯз иди дӯстдоштаи ман аст.', 'Навруз — мой любимый праздник.'),
    ],
  },
  {
    id: 'clothes',
    level: 'A1',
    color: '#d6457a',
    pic: '🧥',
    title: l('Либос', 'Одежда'),
    words: [
      w('trousers', '👖', 'шим', 'брюки', 'These trousers are too long.', 'Ин шим хеле дароз аст.', 'Эти брюки слишком длинные.'),
      w('jeans', '👖', 'ҷинс', 'джинсы', 'I usually wear jeans.', 'Ман одатан ҷинс мепӯшам.', 'Я обычно ношу джинсы.'),
      w('T-shirt', '👕', 'футболка', 'футболка', 'He is wearing a white T-shirt.', 'Ӯ футболкаи сафед пӯшидааст.', 'На нём белая футболка.'),
      w('skirt', '👗', 'юбка', 'юбка', 'She has a long blue skirt.', 'Ӯ юбкаи дарози кабуд дорад.', 'У неё длинная синяя юбка.'),
      w('coat', '🧥', 'палто', 'пальто', "Take your coat. It's cold.", 'Палтоатонро гиред. Ҳаво хунук аст.', 'Возьми пальто. Холодно.'),
      w('sweater', '🧶', 'свитер', 'свитер', 'My mother made this sweater.', 'Модарам ин свитерро бофтааст.', 'Мама связала этот свитер.'),
      w('hat', '👒', 'кулоҳ', 'шапка, шляпа', 'Put your hat on.', 'Кулоҳатонро ба сар кунед.', 'Надень шапку.'),
      w('socks', '🧦', 'ҷӯроб', 'носки', 'I need new socks.', 'Ба ман ҷӯробҳои нав лозим аст.', 'Мне нужны новые носки.'),
      w('boots', '🥾', 'мӯза', 'сапоги, ботинки', 'Wear boots in the snow.', 'Дар барф мӯза пӯшед.', 'В снег надевай сапоги.'),
      w('gloves', '🧤', 'дастпӯшак', 'перчатки', 'Where are my gloves?', 'Дастпӯшакҳои ман куҷоянд?', 'Где мои перчатки?'),
      w('scarf', '🧣', 'шарф', 'шарф', 'This scarf is very warm.', 'Ин шарф хеле гарм аст.', 'Этот шарф очень тёплый.'),
      w('suit', '🤵', 'костюм', 'костюм', 'He wears a suit to work.', 'Ӯ ба кор костюм мепӯшад.', 'Он ходит на работу в костюме.'),
      w('tie', '👔', 'галстук', 'галстук', 'His tie is red.', 'Галстуки ӯ сурх аст.', 'Его галстук красный.'),
      w('glasses', '👓', 'айнак', 'очки', "I can't read without my glasses.", 'Бе айнак хонда наметавонам.', 'Я не могу читать без очков.'),
      w('watch', '⌚', 'соати дастӣ', 'наручные часы', 'My watch is new.', 'Соати дастии ман нав аст.', 'Мои часы новые.'),
      w('ring', '💍', 'ангуштарин', 'кольцо', 'She has a gold ring.', 'Ӯ ангуштарини тиллоӣ дорад.', 'У неё золотое кольцо.'),
      w('clothes', '👚', 'либос', 'одежда', 'I need to buy new clothes.', 'Ман бояд либоси нав харам.', 'Мне нужно купить новую одежду.'),
      w('pocket', '👝', 'киса', 'карман', 'The keys are in my pocket.', 'Калидҳо дар кисаи ман ҳастанд.', 'Ключи у меня в кармане.'),
      w('wear', '🧍', 'пӯшидан, дар бар доштан', 'носить (одежду)', 'What are you wearing today?', 'Имрӯз чӣ пӯшидаед?', 'Во что ты сегодня одет?'),
      w('put on', '🧥', 'пӯшидан (ба бар кардан)', 'надевать', 'Put on your shoes.', 'Пойафзолатонро пӯшед.', 'Надень обувь.'),
      w('take off', '👟', 'кашидан (либос)', 'снимать (одежду)', 'Take off your shoes, please.', 'Лутфан, пойафзолатонро кашед.', 'Снимите, пожалуйста, обувь.'),
      w('try on', '🪞', 'пӯшида дидан', 'примерять', 'Can I try on this jacket?', 'Ин куртаро пӯшида бинам?', 'Можно примерить эту куртку?'),
      w('size', '📏', 'андоза', 'размер', 'What size are you?', 'Андозаи шумо чанд аст?', 'Какой у вас размер?'),
      w('fit', '✅', 'мувофиқ омадан (андоза)', 'подходить (по размеру)', "These shoes don't fit me.", 'Ин пойафзол ба ман мувофиқ нест.', 'Эти туфли мне не подходят по размеру.'),
    ],
  },
  {
    id: 'nature',
    level: 'A1',
    color: '#16a085',
    pic: '🌳',
    title: l('Табиат ва обу ҳаво', 'Природа и погода'),
    words: [
      w('weather', '🌦️', 'обу ҳаво', 'погода', 'What is the weather like today?', 'Имрӯз обу ҳаво чӣ хел аст?', 'Какая сегодня погода?'),
      w('sun', '☀️', 'офтоб', 'солнце', 'The sun is hot today.', 'Имрӯз офтоб гарм аст.', 'Сегодня солнце печёт.'),
      w('rain', '🌧️', 'борон', 'дождь', 'I like the sound of rain.', 'Ман садои боронро дӯст медорам.', 'Я люблю шум дождя.'),
      w('wind', '🌬️', 'шамол', 'ветер', 'The wind is very strong today.', 'Имрӯз шамол хеле сахт аст.', 'Сегодня очень сильный ветер.'),
      w('cloud', '☁️', 'абр', 'облако, туча', 'There are dark clouds in the sky.', 'Дар осмон абрҳои сиёҳ ҳастанд.', 'На небе тёмные тучи.'),
      w('warm', '🌤️', 'гарм (мулоим)', 'тёплый', 'It is warm in spring.', 'Баҳор ҳаво гарм аст.', 'Весной тепло.'),
      w('windy', '🍃', 'шамолӣ', 'ветреный', 'It is windy today.', 'Имрӯз шамол мевазад.', 'Сегодня ветрено.'),
      w('cloudy', '🌥️', 'абрнок', 'облачный', 'It is cloudy but not cold.', 'Ҳаво абрнок аст, вале хунук нест.', 'Облачно, но не холодно.'),
      w('spring', '🌸', 'баҳор', 'весна', 'The trees are green in spring.', 'Баҳор дарахтон сабз мешаванд.', 'Весной деревья зелёные.'),
      w('autumn', '🍂', 'тирамоҳ', 'осень', 'Leaves fall in autumn.', 'Тирамоҳ баргҳо мерезанд.', 'Осенью падают листья.'),
      w('winter', '⛄', 'зимистон', 'зима', 'Winter in the mountains is long.', 'Зимистон дар кӯҳҳо дароз аст.', 'Зима в горах долгая.'),
      w('river', '🏞️', 'дарё', 'река', 'We swim in the river in summer.', 'Тобистон мо дар дарё оббозӣ мекунем.', 'Летом мы купаемся в реке.'),
      w('lake', '🛶', 'кӯл', 'озеро', 'Iskanderkul is a beautiful lake.', 'Искандаркӯл кӯли зебост.', 'Искандеркуль — красивое озеро.'),
      w('forest', '🌲', 'ҷангал', 'лес', 'There are many trees in the forest.', 'Дар ҷангал дарахтони бисёр ҳастанд.', 'В лесу много деревьев.'),
      w('tree', '🌳', 'дарахт', 'дерево', 'We sit under the tree.', 'Мо дар зери дарахт менишинем.', 'Мы сидим под деревом.'),
      w('flower', '🌷', 'гул', 'цветок', 'She gave me a flower.', 'Ӯ ба ман гул дод.', 'Она подарила мне цветок.'),
      w('sky', '🌌', 'осмон', 'небо', 'The sky is blue.', 'Осмон кабуд аст.', 'Небо голубое.'),
      w('star', '⭐', 'ситора', 'звезда', 'At night we can see the stars.', 'Шабона мо ситораҳоро дида метавонем.', 'Ночью видны звёзды.'),
      w('moon', '🌙', 'моҳ (дар осмон)', 'луна', 'Tonight the moon is very big.', 'Имшаб моҳ хеле калон аст.', 'Сегодня луна очень большая.'),
      w('grass', '🌱', 'алаф, сабза', 'трава', 'The children are playing on the grass.', 'Кӯдакон дар болои сабза бозӣ мекунанд.', 'Дети играют на траве.'),
      w('stone', '🪨', 'санг', 'камень', 'This house is made of stone.', 'Ин хона аз санг сохта шудааст.', 'Этот дом из камня.'),
      w('field', '🌾', 'саҳро', 'поле', 'The farmer works in the field.', 'Деҳқон дар саҳро кор мекунад.', 'Фермер работает в поле.'),
      w('hill', '⛰️', 'теппа', 'холм', 'Our house is on a hill.', 'Хонаи мо дар болои теппа аст.', 'Наш дом на холме.'),
      w('desert', '🏜️', 'биёбон', 'пустыня', 'It is very hot in the desert.', 'Дар биёбон хеле гарм аст.', 'В пустыне очень жарко.'),
    ],
  },
  {
    id: 'verbs',
    level: 'A1',
    color: '#5b6ee1',
    pic: '🏃',
    title: l('Феълҳои ҳаррӯза', 'Глаголы на каждый день'),
    words: [
      w('open', '📂', 'кушодан', 'открывать', 'Open the window, please.', 'Лутфан, тирезаро кушоед.', 'Откройте, пожалуйста, окно.'),
      w('close', '🚪', 'пӯшидан, бастан', 'закрывать', 'Close the door, please.', 'Лутфан, дарро пӯшед.', 'Закройте, пожалуйста, дверь.'),
      w('wait', '⏳', 'интизор шудан', 'ждать', 'Wait for me here.', 'Маро дар ин ҷо интизор шавед.', 'Подожди меня здесь.'),
      w('help', '🤝', 'ёрӣ додан', 'помогать', 'Can you help me?', 'Ба ман ёрӣ дода метавонед?', 'Вы можете мне помочь?'),
      w('give', '🎁', 'додан', 'давать', 'Give me your hand.', 'Дастатонро ба ман диҳед.', 'Дай мне руку.'),
      w('take', '✋', 'гирифтан', 'брать', 'Take this bag, please.', 'Лутфан, ин халтаро гиред.', 'Возьмите, пожалуйста, эту сумку.'),
      w('bring', '📦', 'овардан', 'приносить', 'Bring some water, please.', 'Лутфан, каме об биёред.', 'Принеси, пожалуйста, воды.'),
      w('send', '📤', 'фиристодан', 'отправлять', 'I will send you a message.', 'Ман ба шумо паём мефиристам.', 'Я отправлю тебе сообщение.'),
      w('call', '📞', 'занг задан', 'звонить', 'Call me tomorrow.', 'Фардо ба ман занг занед.', 'Позвони мне завтра.'),
      w('ask', '🙋', 'пурсидан', 'спрашивать', 'Can I ask a question?', 'Як савол пурсам?', 'Можно задать вопрос?'),
      w('answer', '💬', 'ҷавоб додан; ҷавоб', 'отвечать; ответ', 'Please answer the question.', 'Лутфан, ба савол ҷавоб диҳед.', 'Пожалуйста, ответьте на вопрос.'),
      w('understand', '💡', 'фаҳмидан', 'понимать', "I don't understand.", 'Ман намефаҳмам.', 'Я не понимаю.'),
      w('know', '🧠', 'донистан', 'знать', 'I know his name.', 'Ман номи ӯро медонам.', 'Я знаю его имя.'),
      w('remember', '📝', 'дар ёд доштан', 'помнить', 'I remember this song.', 'Ман ин сурудро дар ёд дорам.', 'Я помню эту песню.'),
      w('forget', '🙃', 'фаромӯш кардан', 'забывать', "Don't forget your keys.", 'Калидҳоятонро фаромӯш накунед.', 'Не забудь ключи.'),
      w('learn', '📖', 'омӯхтан', 'учить, изучать', 'I learn ten new words every day.', 'Ман ҳар рӯз даҳ калимаи нав меомӯзам.', 'Каждый день я учу десять новых слов.'),
      w('walk', '🚶', 'пиёда гаштан, сайр кардан', 'ходить пешком, гулять', 'We walk in the park every evening.', 'Мо ҳар бегоҳ дар боғ сайр мекунем.', 'Каждый вечер мы гуляем в парке.'),
      w('run', '🏃', 'давидан', 'бегать', 'I run every morning.', 'Ман ҳар саҳар медавам.', 'Я бегаю каждое утро.'),
      w('sit', '🪑', 'нишастан', 'сидеть, садиться', 'Sit here, please.', 'Лутфан, дар ин ҷо нишинед.', 'Садитесь сюда, пожалуйста.'),
      w('stand', '🧍', 'истодан', 'стоять', "Don't stand at the door.", 'Дар назди дар наистед.', 'Не стой в дверях.'),
      w('sleep', '😴', 'хобидан', 'спать', 'The baby is sleeping.', 'Кӯдак хоб аст.', 'Ребёнок спит.'),
      w('wash', '🧼', 'шустан', 'мыть', 'Wash your hands before dinner.', 'Пеш аз хӯроки шом дастҳоятонро шӯед.', 'Мой руки перед ужином.'),
      w('clean', '🧹', 'тоза кардан', 'убирать, чистить', 'I clean my room on Saturdays.', 'Ман рӯзҳои шанбе ҳуҷраамро тоза мекунам.', 'По субботам я убираю свою комнату.'),
      w('start', '▶️', 'сар кардан, сар шудан', 'начинать(ся)', 'The film starts at eight.', 'Филм соати ҳашт сар мешавад.', 'Фильм начинается в восемь.'),
    ],
  },
  {
    id: 'town',
    level: 'A2',
    color: '#0e7490',
    pic: '🏙️',
    title: l('Шаҳр ва роҳ', 'Город и дорога'),
    words: [
      w('street', '🛣️', 'кӯча', 'улица', 'I live on this street.', 'Ман дар ҳамин кӯча зиндагӣ мекунам.', 'Я живу на этой улице.'),
      w('square', '⛲', 'майдон', 'площадь', 'There is a big square in the centre.', 'Дар марказ майдони калон ҳаст.', 'В центре есть большая площадь.'),
      w('market', '🧺', 'бозор', 'рынок', 'I buy fruit at the market.', 'Ман меваро аз бозор мехарам.', 'Я покупаю фрукты на рынке.'),
      w('pharmacy', '💊', 'дорухона', 'аптека', 'Is there a pharmacy near here?', 'Дар ин наздикӣ дорухона ҳаст?', 'Здесь поблизости есть аптека?'),
      w('post office', '📮', 'почта', 'почта', 'The post office is closed on Sunday.', 'Почта рӯзи якшанбе баста аст.', 'В воскресенье почта закрыта.'),
      w('library', '📚', 'китобхона', 'библиотека', 'I read books in the library.', 'Ман дар китобхона китоб мехонам.', 'Я читаю книги в библиотеке.'),
      w('museum', '🏛️', 'осорхона', 'музей', 'The museum opens at ten.', 'Осорхона соати даҳ кушода мешавад.', 'Музей открывается в десять.'),
      w('mosque', '🕌', 'масҷид', 'мечеть', 'There is an old mosque in the city.', 'Дар шаҳр масҷиди қадимӣ ҳаст.', 'В городе есть старая мечеть.'),
      w('restaurant', '🍽️', 'тарабхона', 'ресторан', "Let's eat at a restaurant tonight.", 'Биёед имшаб дар тарабхона хӯрок хӯрем.', 'Давай сегодня поужинаем в ресторане.'),
      w('supermarket', '🛒', 'супермаркет', 'супермаркет', 'We buy food at the supermarket.', 'Мо хӯроквориро аз супермаркет мехарем.', 'Мы покупаем продукты в супермаркете.'),
      w('cinema', '🎬', 'кинотеатр', 'кинотеатр', "Let's go to the cinema.", 'Биёед ба кинотеатр равем.', 'Пойдём в кино.'),
      w('stadium', '🏟️', 'варзишгоҳ', 'стадион', 'The stadium is full of people.', 'Варзишгоҳ пур аз одам аст.', 'Стадион полон людей.'),
      w('university', '🎓', 'донишгоҳ', 'университет', 'My sister studies at university.', 'Хоҳарам дар донишгоҳ мехонад.', 'Моя сестра учится в университете.'),
      w('police station', '🚓', 'шуъбаи милитсия', 'полицейский участок', 'The police station is next to the bank.', 'Шуъбаи милитсия дар паҳлуи бонк аст.', 'Полицейский участок рядом с банком.'),
      w('bus stop', '🚏', 'истгоҳи автобус', 'автобусная остановка', 'Wait for me at the bus stop.', 'Маро дар истгоҳи автобус интизор шавед.', 'Жди меня на автобусной остановке.'),
      w('car park', '🅿️', 'таваққуфгоҳ', 'парковка', 'Where is the car park?', 'Таваққуфгоҳ куҷост?', 'Где парковка?'),
      w('corner', '📐', 'кунҷ', 'угол', 'The café is on the corner.', 'Қаҳвахона дар кунҷи кӯча аст.', 'Кафе на углу.'),
      w('traffic lights', '🚦', 'чароғаки роҳ', 'светофор', 'Turn left at the traffic lights.', 'Дар назди чароғак ба чап гардед.', 'На светофоре поверните налево.'),
      w('crossroads', '✖️', 'чорраҳа', 'перекрёсток', 'Turn right at the crossroads.', 'Дар чорраҳа ба рост гардед.', 'На перекрёстке поверните направо.'),
      w('straight on', '⬆️', 'рост (ба пеш)', 'прямо', 'Go straight on for two minutes.', 'Ду дақиқа рост равед.', 'Идите прямо две минуты.'),
      w('behind', '🔙', 'дар паси', 'за, позади', 'The garden is behind the house.', 'Боғ дар паси хона аст.', 'Сад за домом.'),
      w('opposite', '↔️', 'рӯ ба рӯи', 'напротив', 'The bank is opposite the school.', 'Бонк рӯ ба рӯи мактаб аст.', 'Банк напротив школы.'),
      w('between', '↕️', 'дар байни', 'между', 'The shop is between the bank and the café.', 'Мағоза дар байни бонк ва қаҳвахона аст.', 'Магазин между банком и кафе.'),
      w('centre', '🎯', 'марказ', 'центр', 'I work in the city centre.', 'Ман дар маркази шаҳр кор мекунам.', 'Я работаю в центре города.'),
    ],
  },
  {
    id: 'school',
    level: 'A2',
    color: '#7a5af5',
    pic: '🎒',
    title: l('Мактаб ва таҳсил', 'Школа и учёба'),
    words: [
      w('book', '📕', 'китоб', 'книга', 'This book is very interesting.', 'Ин китоб хеле ҷолиб аст.', 'Эта книга очень интересная.'),
      w('pen', '🖊️', 'ручка', 'ручка', 'I need a pen.', 'Ба ман ручка лозим аст.', 'Мне нужна ручка.'),
      w('pencil', '✏️', 'қалам', 'карандаш', 'Write with a pencil.', 'Бо қалам нависед.', 'Пишите карандашом.'),
      w('notebook', '📓', 'дафтар', 'тетрадь', 'Open your notebooks.', 'Дафтарҳоятонро кушоед.', 'Откройте тетради.'),
      w('desk', '🪑', 'миз, парта', 'парта, письменный стол', 'My bag is under the desk.', 'Халтаи ман дар зери миз аст.', 'Моя сумка под партой.'),
      w('board', '🧑‍🏫', 'тахтаи синф', 'доска', 'The teacher writes on the board.', 'Муаллим дар тахта менависад.', 'Учитель пишет на доске.'),
      w('lesson', '📖', 'дарс', 'урок', 'We have five lessons today.', 'Имрӯз мо панҷ дарс дорем.', 'Сегодня у нас пять уроков.'),
      w('homework', '📝', 'вазифаи хонагӣ', 'домашнее задание', 'Did you do your homework?', 'Вазифаи хонагиатонро иҷро кардед?', 'Ты сделал домашнее задание?'),
      w('classroom', '🏫', 'синфхона', 'класс (кабинет)', 'Our classroom is on the second floor.', 'Синфхонаи мо дар ошёнаи дуюм аст.', 'Наш класс на втором этаже.'),
      w('exam', '📄', 'имтиҳон', 'экзамен', 'The exam is next week.', 'Имтиҳон ҳафтаи оянда аст.', 'Экзамен на следующей неделе.'),
      w('question', '❓', 'савол', 'вопрос', 'I have a question.', 'Ман савол дорам.', 'У меня есть вопрос.'),
      w('word', '🔤', 'калима', 'слово', 'What does this word mean?', 'Ин калима чӣ маъно дорад?', 'Что значит это слово?'),
      w('grade', '🅰️', 'баҳо', 'оценка', 'I got a good grade.', 'Ман баҳои хуб гирифтам.', 'Я получил хорошую оценку.'),
      w('subject', '📚', 'фан', 'предмет', 'What is your favourite subject?', 'Фанни дӯстдоштаи шумо кадом аст?', 'Какой твой любимый предмет?'),
      w('dictionary', '📘', 'луғат', 'словарь', 'Look in the dictionary.', 'Ба луғат нигаред.', 'Посмотри в словаре.'),
      w('pupil', '🧒', 'хонанда', 'ученик', 'There are thirty pupils in our class.', 'Дар синфи мо сӣ хонанда ҳаст.', 'В нашем классе тридцать учеников.'),
      w('maths', '➗', 'математика', 'математика', 'Maths is difficult for me.', 'Математика барои ман душвор аст.', 'Математика мне даётся трудно.'),
      w('history', '🏺', 'таърих', 'история', 'We study the history of Tajikistan.', 'Мо таърихи Тоҷикистонро меомӯзем.', 'Мы изучаем историю Таджикистана.'),
      w('geography', '🌍', 'ҷуғрофия', 'география', 'In geography we learn about countries.', 'Дар дарси ҷуғрофия мо дар бораи кишварҳо меомӯзем.', 'На географии мы узнаём о странах.'),
      w('science', '🔬', 'фанҳои табиӣ', 'естественные науки', 'She is good at science.', 'Ӯ дар фанҳои табиӣ хуб аст.', 'Она сильна в естественных науках.'),
      w('language', '🗣️', 'забон', 'язык', 'How many languages do you speak?', 'Шумо бо чанд забон гап мезанед?', 'На скольких языках ты говоришь?'),
      w('practise', '🔁', 'машқ кардан', 'практиковаться', 'Practise every day.', 'Ҳар рӯз машқ кунед.', 'Занимайтесь каждый день.'),
      w('explain', '🧑‍🏫', 'фаҳмондан', 'объяснять', 'Can you explain this word?', 'Ин калимаро фаҳмонда метавонед?', 'Можете объяснить это слово?'),
      w('repeat', '🔂', 'такрор кардан', 'повторять', 'Please repeat after me.', 'Лутфан, пас аз ман такрор кунед.', 'Пожалуйста, повторяйте за мной.'),
    ],
  },
  {
    id: 'jobs',
    level: 'A2',
    color: '#a0693a',
    pic: '👷',
    title: l('Касбу кор', 'Профессии и работа'),
    words: [
      w('chef', '👨‍🍳', 'ошпаз', 'повар', 'The chef makes great plov.', 'Ошпаз палави олӣ мепазад.', 'Повар готовит отличный плов.'),
      w('waiter', '🤵', 'пешхизмат', 'официант', 'The waiter brings the menu.', 'Пешхизмат менюро меорад.', 'Официант приносит меню.'),
      w('builder', '👷', 'бинокор', 'строитель', 'My uncle is a builder.', 'Амакам бинокор аст.', 'Мой дядя — строитель.'),
      w('police officer', '👮', 'корманди милитсия', 'полицейский', 'The police officer helps people.', 'Корманди милитсия ба одамон ёрӣ медиҳад.', 'Полицейский помогает людям.'),
      w('lawyer', '⚖️', 'ҳуқуқшинос', 'юрист', 'She wants to be a lawyer.', 'Ӯ мехоҳад ҳуқуқшинос шавад.', 'Она хочет стать юристом.'),
      w('businessman', '💼', 'соҳибкор', 'бизнесмен', 'My father is a businessman.', 'Падарам соҳибкор аст.', 'Мой отец — бизнесмен.'),
      w('dentist', '🦷', 'духтури дандон', 'стоматолог', 'I go to the dentist twice a year.', 'Ман соле ду бор ба духтури дандон меравам.', 'Я хожу к стоматологу два раза в год.'),
      w('vet', '🐾', 'байтор', 'ветеринар', 'The vet is looking at our cat.', 'Байтор гурбаи моро муоина мекунад.', 'Ветеринар осматривает нашу кошку.'),
      w('mechanic', '🔧', 'механик (устои мошин)', 'автомеханик', 'The mechanic is repairing my car.', 'Механик мошини маро таъмир мекунад.', 'Механик ремонтирует мою машину.'),
      w('hairdresser', '💇', 'сартарош', 'парикмахер', 'I go to the hairdresser every month.', 'Ман ҳар моҳ ба сартарош меравам.', 'Я каждый месяц хожу к парикмахеру.'),
      w('tailor', '🧵', 'дарзӣ', 'портной', 'The tailor made me a new suit.', 'Дарзӣ ба ман костюми нав дӯхт.', 'Портной сшил мне новый костюм.'),
      w('baker', '🥖', 'нонвой', 'пекарь', 'The baker gets up at four.', 'Нонвой соати чор мехезад.', 'Пекарь встаёт в четыре.'),
      w('programmer', '💻', 'барномасоз', 'программист', 'Programmers work with computers.', 'Барномасозон бо компютер кор мекунанд.', 'Программисты работают с компьютерами.'),
      w('journalist', '📰', 'рӯзноманигор', 'журналист', 'The journalist is writing an article.', 'Рӯзноманигор мақола навишта истодааст.', 'Журналист пишет статью.'),
      w('artist', '🎨', 'рассом', 'художник', 'The artist is painting the mountains.', 'Рассом кӯҳҳоро тасвир мекунад.', 'Художник рисует горы.'),
      w('singer', '🎤', 'сароянда', 'певец, певица', 'She is a famous singer.', 'Ӯ сарояндаи машҳур аст.', 'Она известная певица.'),
      w('job', '🧰', 'кор, вазифа', 'работа', 'I am looking for a job.', 'Ман кор ҷустуҷӯ дорам.', 'Я ищу работу.'),
      w('boss', '🧑‍💼', 'сардор', 'начальник', 'My boss is very kind.', 'Сардори ман хеле меҳрубон аст.', 'Мой начальник очень добрый.'),
      w('colleague', '🤝', 'ҳамкор', 'коллега', 'My colleagues are very friendly.', 'Ҳамкорони ман хеле хушмуомилаанд.', 'Мои коллеги очень дружелюбные.'),
      w('salary', '💵', 'маош', 'зарплата', 'Is the salary good?', 'Маош хуб аст?', 'Зарплата хорошая?'),
      w('company', '🏢', 'ширкат', 'компания', 'She works for a big company.', 'Ӯ дар як ширкати калон кор мекунад.', 'Она работает в большой компании.'),
      w('factory', '🏭', 'корхона', 'завод, фабрика', 'My father works at a factory.', 'Падарам дар корхона кор мекунад.', 'Мой отец работает на заводе.'),
      w('earn', '💰', 'пул кор кардан', 'зарабатывать', 'He earns a lot of money.', 'Ӯ пули зиёд кор мекунад.', 'Он зарабатывает много денег.'),
      w('retired', '👴', 'нафақахӯр', 'на пенсии', 'My grandfather is retired.', 'Бобоям нафақахӯр аст.', 'Мой дедушка на пенсии.'),
    ],
  },
  {
    id: 'feelings',
    level: 'A2',
    color: '#c94f4f',
    pic: '😊',
    title: l('Эҳсосот ва хислат', 'Чувства и характер'),
    words: [
      w('happy', '😊', 'хушбахт', 'счастливый', 'They are a happy family.', 'Онҳо оилаи хушбахт ҳастанд.', 'Это счастливая семья.'),
      w('sad', '😢', 'ғамгин', 'грустный', 'Why are you sad?', 'Чаро ғамгин ҳастед?', 'Почему ты грустный?'),
      w('angry', '😠', 'хашмгин', 'сердитый', 'My father is angry with me.', 'Падарам аз ман хашмгин аст.', 'Папа на меня сердится.'),
      w('afraid', '😨', 'тарсон (тарсидан)', 'бояться (испуганный)', 'I am afraid of the dark.', 'Ман аз торикӣ метарсам.', 'Я боюсь темноты.'),
      w('surprised', '😮', 'ҳайрон', 'удивлённый', 'I was surprised by the news.', 'Ман аз ин хабар ҳайрон шудам.', 'Я был удивлён этой новостью.'),
      w('bored', '🥱', 'дилгир', 'скучающий (мне скучно)', "I am bored. Let's go out.", 'Ман дилгир шудам. Биё, берун равем.', 'Мне скучно. Пойдём погуляем.'),
      w('excited', '🤩', 'бо ҳаяҷон, хурсанд', 'в восторге, в предвкушении', 'The children are excited about the holiday.', 'Кӯдакон бо ҳаяҷон идро интизоранд.', 'Дети в предвкушении праздника.'),
      w('nervous', '😬', 'ноором, асабонӣ', 'нервничающий', 'I am always nervous before exams.', 'Ман пеш аз имтиҳон ҳамеша ноором мешавам.', 'Я всегда нервничаю перед экзаменами.'),
      w('kind', '🤗', 'меҳрубон', 'добрый', 'Our teacher is very kind.', 'Муаллими мо хеле меҳрубон аст.', 'Наш учитель очень добрый.'),
      w('friendly', '🙂', 'хушмуомила', 'дружелюбный', 'The people here are friendly.', 'Одамони ин ҷо хушмуомилаанд.', 'Люди здесь дружелюбные.'),
      w('funny', '😂', 'хандаовар, шӯх', 'смешной, весёлый', 'My brother is very funny.', 'Бародарам хеле шӯх аст.', 'Мой брат очень смешной.'),
      w('clever', '🧠', 'зирак, доно', 'умный', 'She is a clever girl.', 'Ӯ духтари зирак аст.', 'Она умная девочка.'),
      w('lazy', '🦥', 'танбал', 'ленивый', "Don't be lazy!", 'Танбал набошед!', 'Не ленись!'),
      w('honest', '🫡', 'ростқавл, ҳалол', 'честный', 'He is an honest man.', 'Ӯ марди ростқавл аст.', 'Он честный человек.'),
      w('shy', '🙈', 'шармгин', 'застенчивый', 'She is shy with new people.', 'Ӯ бо одамони нав шарм мекунад.', 'Она стесняется новых людей.'),
      w('polite', '🎩', 'боадаб', 'вежливый', 'Be polite to your guests.', 'Бо меҳмонон боадаб бошед.', 'Будьте вежливы с гостями.'),
      w('proud', '🦚', 'фахр кардан', 'гордиться (гордый)', 'I am proud of you.', 'Ман аз ту фахр мекунам.', 'Я горжусь тобой.'),
      w('calm', '😌', 'ором', 'спокойный', 'Please stay calm.', 'Лутфан, ором бошед.', 'Пожалуйста, сохраняйте спокойствие.'),
      w('lonely', '🥀', 'танҳо (дилтанг)', 'одинокий', 'He feels lonely in the big city.', 'Ӯ дар шаҳри калон худро танҳо ҳис мекунад.', 'Ему одиноко в большом городе.'),
      w('glad', '😀', 'шод', 'рад', "I'm glad you came.", 'Шодам, ки омадед.', 'Рад, что вы пришли.'),
      w('love', '❤️', 'дӯст доштан', 'любить', 'I love my family.', 'Ман оилаамро дӯст медорам.', 'Я люблю свою семью.'),
      w('hate', '💢', 'бад дидан', 'ненавидеть', 'I hate waiting.', 'Ман интизориро бад мебинам.', 'Ненавижу ждать.'),
      w('feel', '💭', 'ҳис кардан', 'чувствовать', 'How do you feel today?', 'Имрӯз худро чӣ хел ҳис мекунед?', 'Как вы себя сегодня чувствуете?'),
      w('smile', '😄', 'табассум', 'улыбка', 'She has a beautiful smile.', 'Ӯ табассуми зебо дорад.', 'У неё красивая улыбка.'),
    ],
  },
]

/** Every topic, batch by batch, easiest first. */
export const TOPICS: Topic[] = [...TOPICS_1, ...TOPICS_2, ...TOPICS_3, ...TOPICS_4, ...TOPICS_5, ...TOPICS_6, ...TOPICS_7, ...TOPICS_8, ...TOPICS_9, ...TOPICS_10, ...TOPICS_11, ...TOPICS_12, ...TOPICS_13]
/** Chinese topics: words written in characters, sentences with a space between words. Easiest first. */
const lvOrder = (t: Topic) => Number(t.level.slice(4, 5))
export const ZH_TOPICS: Topic[] = [...ZH_TOPICS_1, ...ZH_TOPICS_2, ...ZH_TOPICS_3, ...ZH_TOPICS_4, ...ZH_TOPICS_5].sort((a, b) => lvOrder(a) - lvOrder(b))

// ---- Lessons built from the word lists ----

const shuffle = <T,>(a: T[]) => {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}
const plain = (s: string) => s.replace(/[.,!?…，。！？、；：]/g, '').replace(/\s+/g, ' ').trim()
const toks = (s: string) => plain(s).toLowerCase().split(' ')
const sameTr = (a: L, b: L) => a.tg === b.tg || a.ru === b.ru

/** Two wrong options from the same topic, each with its own meaning. */
const others = (t: Topic, x: TWord, n = 2) => {
  const out: TWord[] = []
  for (const o of shuffle(t.words)) if (out.length < n && o !== x && !sameTr(o.tr, x.tr) && !out.some((y) => sameTr(y.tr, o.tr))) out.push(o)
  return out
}

/** Small words that could make another correct sentence: never used as extra tiles. */
const GLUE = new Set('a an the is are am was were be very too to in on at of for with from and but or not my your his her our their its it i you he she we they me him us them this that these those there here do does did don\'t can please some'.split(' '))
// Chinese: pronouns, particles and small words that fit almost any sentence.
for (const g of '我 你 他 她 我们 你们 他们 的 了 吗 呢 吧 是 很 也 都 不 没 在 有 和 一 个 这 那 这儿 要 会 太 就 还 给'.split(' ')) GLUE.add(g)

/** Tiles from the topic's other examples that are not in the answer. */
const extras = (t: Topic, x: TWord, n = 3) => {
  const mine = new Set(toks(x.ex))
  const pool = shuffle(t.words.filter((o) => o !== x).flatMap((o) => toks(o.ex))).filter((k) => !GLUE.has(k))
  const out: string[] = []
  for (const k of pool) if (out.length < n && !mine.has(k) && !out.includes(k)) out.push(k)
  return out
}

const choose = (t: Topic, x: TWord): Ex => {
  const opts = shuffle([x, ...others(t, x)])
  return { k: 'choose', en: x.en, opts: opts.map((o) => o.tr), ans: opts.indexOf(x) }
}
const pick = (t: Topic, x: TWord): Ex => {
  const opts = shuffle([x, ...others(t, x)])
  return { k: 'pick', q: x.tr, opts: opts.map((o) => o.en), ans: opts.indexOf(x) }
}

/** Four words: meet two, check one, meet the others, check, then match all four. */
const group = (t: Topic, g: TWord[]): Ex[] => {
  const card = (x: TWord): Ex => ({ k: 'new', en: x.en, tr: x.tr, pic: x.pic, ex: [x.ex, x.exTr] })
  const ex: Ex[] = [card(g[0]), card(g[1]), choose(t, g[0]), card(g[2]), pick(t, g[1])]
  if (g[3]) ex.push(card(g[3]), choose(t, g[3]))
  ex.push(pick(t, g[2]))
  if (g.length >= 3) ex.push({ k: 'match', pairs: g.map((x) => [x.en, x.tr]) })
  return ex
}

/** A whole lesson: two groups of new words, then the words inside sentences. */
const makeLesson = (t: Topic, ws: TWord[], i: number): Lesson => {
  const ex = [...group(t, ws.slice(0, 4)), ...group(t, ws.slice(4, 8))]
  const [a, b, c] = shuffle(ws)
  ex.push({ k: 'listen', ans: plain(a.ex), extra: extras(t, a), tr: a.exTr })
  ex.push({ k: 'build', q: b.exTr, ans: plain(b.ex), extra: extras(t, b) })
  ex.push({ k: 'speak', en: c.ex, tr: c.exTr })
  return { id: `t-${t.id}-${i + 1}`, title: t.title, ex }
}

const chunks = <T,>(a: T[], n: number) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n))

/** Each topic's lessons, built once per app start (options are shuffled). */
const lessonsOf = (ts: Topic[]): Record<string, Lesson[]> => Object.fromEntries(ts.map((t) => [t.id, chunks(t.words, PER_LESSON).map((ws, i) => makeLesson(t, ws, i))]))
export const TOPIC_LESSONS = lessonsOf(TOPICS)
export const ALL_TOPIC_LESSONS = Object.values(TOPIC_LESSONS).flat()
export const ZH_TOPIC_LESSONS = lessonsOf(ZH_TOPICS)
export const ALL_ZH_TOPIC_LESSONS = Object.values(ZH_TOPIC_LESSONS).flat()
