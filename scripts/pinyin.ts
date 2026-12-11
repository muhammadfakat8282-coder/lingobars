// Writes src/course/zh_py.ts: the pinyin of every Chinese word the course uses.
// Run with `npm run pinyin` after changing the Chinese course.
import { writeFileSync } from 'node:fs'
import { pinyin } from 'pinyin-pro'
import { ZH } from '../src/course/zh'
import { ZH_TOPICS } from '../src/course/topics'
import { ZH_STORIES } from '../src/course/zh_stories'
// Readings of multi-character HSK words, from the HSK 3.0 lists of Complete HSK Vocabulary (MIT):
// they have the textbook neutral tones the converter misses.
import HSK from './hsk_py.json'

const HAN = /[㐀-鿿]/
const hanOf = (s: string) => [...s].filter((c) => HAN.test(c)).join('')

// Textbook readings where the converter differs: neutral tones, 儿 endings and a few words.
const FIX: Record<string, string> = {
  点儿: 'diǎn r', 分量: 'fèn liàng', 好好儿: 'hǎo hāo r', 珠子: 'zhū zi', 看过: 'kàn guo', 一百万: 'yì bǎi wàn', 解决不了: 'jiě jué bu liǎo', 金子: 'jīn zi', 大都: 'dà dōu', 钻: 'zuān', 地道: 'dì dao', 尽: 'jǐn', 工夫: 'gōng fu', 射中: 'shè zhòng', 露: 'lù', 看好: 'kàn hǎo', 媳妇: 'xí fu', 夹: 'jiā', 撒: 'sǎ', 折: 'zhé', 扎: 'zhā', 卷: 'juǎn', 泡: 'pào', 粘: 'zhān', 铺: 'pū', 好学: 'hào xué', 大方: 'dà fang', 小气: 'xiǎo qi', 一下子: 'yī xià zi', 队伍: 'duì wu', 处: 'chù', 调: 'diào', 没法儿: 'méi fǎ r', 称: 'chēng', 划: 'huá', 结: 'jié', 欧洲: 'ōu zhōu', 位置: 'wèi zhì', 炸: 'zhá', 唉: 'āi', 老婆: 'lǎo po', 大爷: 'dà ye', 听不懂: 'tīng bu dǒng', 朋友们: 'péng you men', 玩儿: 'wán r', 见过: 'jiàn guo', 桃子: 'táo zi', 橙子: 'chéng zi', 狮子: 'shī zi', 下载: 'xià zài', 切: 'qiē',
  是: 'shì', 嗯: 'èn', 受不了: 'shòu bu liǎo', 量: 'liàng', 待: 'dāi', 假: 'jiǎ', 背: 'bēi', 倒: 'dào', 转: 'zhuǎn', 空: 'kōng', 好处: 'hǎo chù', 重点: 'zhòng diǎn', 态度: 'tài dù', 数: 'shǔ', 重: 'zhòng', 教学: 'jiào xué', 结果: 'jié guǒ', 弹: 'tán', 强: 'qiáng', 落: 'luò', 降: 'jiàng', 乘: 'chéng', 咳: 'ké', 大夫: 'dài fu', 角: 'jiǎo', 节: 'jié', 查: 'chá', 子: 'zǐ', 上: 'shàng', 更: 'gèng', 差: 'chà', 为: 'wèi', 干: 'gàn', 种: 'zhǒng', 中: 'zhōng', 要: 'yào', 少: 'shǎo', 发: 'fā', 刻: 'kè', 便: 'biàn', 间: 'jiān', 一会儿: 'yī huì r', 有意思: 'yǒu yì si', 没意思: 'méi yì si', 小时候: 'xiǎo shí hou', 事情: 'shì qing', 不好意思: 'bù hǎo yì si', 告诉: 'gào su', 记得: 'jì de', 这么: 'zhè me', 那么: 'nà me', 为什么: 'wèi shén me', 还是: 'hái shi', 帮忙: 'bāng máng', 啊: 'a',
  名字: 'míng zi', 客气: 'kè qi', 不客气: 'bù kè qi', 关系: 'guān xi', 没关系: 'méi guān xi', 对不起: 'duì bu qǐ',
  学生: 'xué sheng', 东西: 'dōng xi', 衣服: 'yī fu', 朋友: 'péng you', 喜欢: 'xǐ huan', 认识: 'rèn shi',
  时候: 'shí hou', 漂亮: 'piào liang', 先生: 'xiān sheng', 意思: 'yì si', 便宜: 'pián yi', 休息: 'xiū xi',
  舒服: 'shū fu', 明白: 'míng bai', 知道: 'zhī dao', 地方: 'dì fang', 什么: 'shén me', 怎么: 'zěn me',
  怎么样: 'zěn me yàng', 多少: 'duō shao', 哥哥: 'gē ge', 姐姐: 'jiě jie', 弟弟: 'dì di', 妹妹: 'mèi mei',
  爸爸: 'bà ba', 妈妈: 'mā ma', 谢谢: 'xiè xie', 桌子: 'zhuō zi', 椅子: 'yǐ zi', 杯子: 'bēi zi',
  哪儿: 'nǎ r', 这儿: 'zhè r', 那儿: 'nà r', 一点儿: 'yì diǎn r', 女儿: 'nǚ ér', 儿子: 'ér zi',
  个: 'gè', 的: 'de', 了: 'le', 吗: 'ma', 呢: 'ne', 吧: 'ba', 们: 'men', 都: 'dōu', 还: 'hái', 着: 'zhe',
  得: 'de', 地: 'de', 教: 'jiāo', 累: 'lèi', 正: 'zhèng', 打: 'dǎ', 离: 'lí', 跑: 'pǎo', 鸟: 'niǎo', 万: 'wàn', 过: 'guo', 别: 'bié', 比: 'bǐ', 等: 'děng', 笑: 'xiào', 帮: 'bāng', 词: 'cí', 从: 'cóng', 时: 'shí', 药: 'yào', 错: 'cuò', 高: 'gāo', 花: 'huā', 周: 'zhōu', 左: 'zuǒ', 门: 'mén', 路: 'lù', 楼: 'lóu', 班: 'bān', 包: 'bāo', 题: 'tí', 阴: 'yīn', 游: 'yóu', 鱼: 'yú', 拿: 'ná', 长: 'cháng', 行: 'xíng', 觉: 'jiào', 好: 'hǎo', 那: 'nà', 哪: 'nǎ', 一: 'yī', 不: 'bù',
  好的: 'hǎo de', 睡觉: 'shuì jiào', 中国菜: 'zhōng guó cài', 太了: 'tài le', 塔吉克斯坦: 'tǎ jí kè sī tǎn',
  塔吉克人: 'tǎ jí kè rén', 早上: 'zǎo shang', 那边: 'nà bian', 这边: 'zhè biān', 外边: 'wài bian', 这里: 'zhè lǐ',
  那里: 'nà li', 哪里: 'nǎ lǐ', 觉得: 'jué de', 有点儿: 'yǒu diǎn r', 好玩儿: 'hǎo wán r', 喂: 'wéi', 只: 'zhǐ',
  小朋友: 'xiǎo péng you', 男朋友: 'nán péng you', 女朋友: 'nǚ péng you', 包子: 'bāo zi', 饺子: 'jiǎo zi', 孩子: 'hái zi',
  时间: 'shí jiān', 杜尚别: 'dù shàng bié', 库洛布: 'kù luò bù', 王: 'wáng', 看见: 'kàn jiàn', 听见: 'tīng jiàn', 女士: 'nǚ shì', 李明: 'lǐ míng', 阿里: 'ā lǐ', 号: 'hào', 两: 'liǎng', 晚上: 'wǎn shang', 谁: 'shéi',
}

const strings: string[] = []
const add = (s: string | undefined) => s && HAN.test(s) && strings.push(s)
for (const u of ZH.units)
  for (const l of u.lessons)
    for (const e of l.ex) {
      if (e.k === 'new') add(e.en), add(e.ex?.[0])
      if (e.k === 'tip') e.examples?.forEach((x) => add(x[0]))
      if (e.k === 'choose') add(e.en)
      if (e.k === 'pick') e.opts.forEach(add)
      if (e.k === 'build') add(e.ans), e.extra.forEach(add), e.alt?.forEach(add)
      if (e.k === 'listen') add(e.ans), e.extra.forEach(add)
      if (e.k === 'speak') add(e.en)
      if (e.k === 'match') e.pairs.forEach((p) => add(p[0]))
      if (e.k === 'fill') add(e.before), add(e.after), e.opts.forEach(add)
      if (e.k === 'reply') add(e.say), e.opts.forEach(add)
      if (e.k === 'read') add(e.title), add(e.text), e.qs.forEach((q) => (add(q.q), q.opts.forEach(add)))
    }

for (const t of ZH_TOPICS) for (const x of t.words) add(x.en), add(x.ex)
for (const st of ZH_STORIES) for (const x of st.steps) if ('q' in x) add(x.q), x.opts.forEach(add); else add(x.en)

const PY: Record<string, string> = {}
const seen: Record<string, Set<string>> = {}
for (const s of strings) {
  const toks = s.split(/\s+/).map(hanOf).filter(Boolean)
  // Read the whole sentence at once, so the converter sees each word in context.
  const all = pinyin(toks.join(''), { type: 'array', toneSandhi: false })
  let k = 0
  for (const t of toks) {
    const py = FIX[t] ?? (HSK as Record<string, string>)[t] ?? all.slice(k, k + t.length).join(' ')
    k += t.length
    ;(seen[t] ??= new Set()).add(py)
    PY[t] ??= py
  }
}
// A word read two ways in different sentences: show it, so a fix can be added above.
for (const [w, ps] of Object.entries(seen)) if (ps.size > 1) console.log('two readings:', w, [...ps].join(' | '))

const keys = Object.keys(PY).sort()
writeFileSync(
  'src/course/zh_py.ts',
  `// Generated by scripts/pinyin.ts (npm run pinyin): pinyin of every Chinese word in the course.\n` +
    `export const PY: Record<string, string> = {\n${keys.map((k) => `  '${k}': '${PY[k]}',`).join('\n')}\n}\n`,
)
console.log(keys.length, 'words')
