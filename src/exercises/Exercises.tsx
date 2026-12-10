import { useEffect, useMemo, useRef, useState } from 'react'
import type { Ex, L, Result, UiLang } from '../types'
import { t, tr } from '../i18n'
import { assess, canListen, listen, say, sfx, tipFor, words, type Assessment } from '../speech'
import { Mic, Snail, Speaker } from '../components/Icons'
import { Mascot } from '../components/Mascot'
import { Tx } from '../components/Tx'
import { getState } from '../store'
import { isZh } from '../zh'

export type ExProps<K extends Ex['k']> = {
  ex: Extract<Ex, { k: K }>
  lang: UiLang
  /** True once the answer has been checked: freeze input. */
  locked: boolean
  /** Hand the lesson a checker, or null while there is nothing to check. */
  setCheck: (f: (() => Result) | null) => void
  /** For exercises that finish on their own (match, speak). */
  finish: (r: Result) => void
}

const shuffle = <T,>(a: T[]) => {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}
/** Chinese is compared without the word spaces: tiles may split a sentence differently. */
const same = (a: string, b: string) => (isZh(a) ? words(a).join('') === words(b).join('') : words(a).join(' ') === words(b).join(' '))
/** A word to say on its own: drop punctuation, keep letters and characters. */
const bareWord = (w: string) => w.replace(/[^A-Za-z0-9'’ \u3400-\u9fff-]/g, '')

function SayBtn({ text, big }: { text: string; big?: boolean }) {
  return (
    <span className="saybtns">
      <button className={`say ${big ? 'big' : ''}`} onClick={() => say(text)} aria-label="Play">
        <Speaker size={big ? 40 : 24} />
      </button>
      {big && (
        <button className="say slow" onClick={() => say(text, true)} aria-label="Slow">
          <Snail size={24} />
        </button>
      )}
    </span>
  )
}

/** Mascot with a speech bubble: the prompt. */
function Bubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="bubble-row">
      <Mascot size={92} mood="talk" />
      <div className="bubble">{children}</div>
    </div>
  )
}

export function NewWord({ ex, lang }: ExProps<'new'>) {
  useEffect(() => say(ex.en), [ex.en])
  return (
    <div className="ex-new">
      <h2 className="ex-h">
        <span className="pill">{t(lang, 'newWord')}</span>
      </h2>
      <div className="card-new">
        {ex.pic && <div className="pic">{ex.pic}</div>}
        <div className="en">
          <Tx s={ex.en} /> <SayBtn text={ex.en} />
        </div>
        <div className="trl">{tr(lang, ex.tr)}</div>
        {ex.ex && (
          <div className="nw-ex">
            <button className="say sm" onClick={() => say(ex.ex![0])} aria-label="Play">
              <Speaker size={18} />
            </button>
            <div>
              <b>
                <Tx s={ex.ex[0]} />
              </b>
              <span>{tr(lang, ex.ex[1])}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export function Tip({ ex, lang }: ExProps<'tip'>) {
  return (
    <div className="ex-tip">
      <h2 className="ex-h">
        <span className="pill violet">{t(lang, 'grammar')}</span>
      </h2>
      <div className="tip">
        <div className="tip-head">
          <Mascot size={70} mood="happy" />
          <h3>{tr(lang, ex.title)}</h3>
        </div>
        <p>{tr(lang, ex.body)}</p>
        {ex.examples && (
          <ul>
            {ex.examples.map(([en, m]) => (
              <li key={en}>
                <button className="say sm" onClick={() => say(en)} aria-label="Play">
                  <Speaker size={18} />
                </button>
                <div>
                  <b>
                    <Tx s={en} />
                  </b>
                  <span>{tr(lang, m)}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

function Options({ opts, sel, setSel, locked, ans, en }: { opts: string[]; sel: number | null; setSel: (i: number) => void; locked: boolean; ans: number; en?: boolean }) {
  useEffect(() => {
    if (locked) return
    const k = (e: KeyboardEvent) => {
      const n = +e.key
      if (n >= 1 && n <= opts.length) setSel(n - 1)
    }
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  }, [opts.length, locked, setSel])
  return (
    <div className="opts">
      {opts.map((o, i) => (
        <button
          key={i}
          className={`opt ${sel === i ? 'sel' : ''} ${locked && i === ans ? 'ok' : ''} ${locked && sel === i && i !== ans ? 'bad' : ''}`}
          disabled={locked}
          onClick={() => {
            setSel(i)
            if (en) say(o)
            else sfx.tap()
          }}
        >
          <kbd>{i + 1}</kbd>
          {en ? <Tx s={o} /> : o}
        </button>
      ))}
    </div>
  )
}

export function Choose({ ex, lang, locked, setCheck }: ExProps<'choose'>) {
  const [sel, setSel] = useState<number | null>(null)
  useEffect(() => say(ex.en), [ex.en])
  useEffect(() => {
    setCheck(sel === null ? null : () => ({ ok: sel === ex.ans, solution: tr(lang, ex.opts[ex.ans]) }))
  }, [sel, ex, lang, setCheck])
  return (
    <div>
      <h2 className="ex-h">{t(lang, ex.hide ? 'hearMeaning' : 'chooseMeaning')}</h2>
      {ex.hide && !locked ? (
        <div className="listen-box">
          <SayBtn text={ex.en} big />
        </div>
      ) : (
        <Bubble>
          <span className="en-big">
            <Tx s={ex.en} />
          </span>{' '}
          <SayBtn text={ex.en} />
        </Bubble>
      )}
      <Options opts={ex.opts.map((o) => tr(lang, o))} sel={sel} setSel={setSel} locked={locked} ans={ex.ans} />
    </div>
  )
}

/** A conversation step: the other person speaks; the learner picks the natural, correct reply. */
export function Reply({ ex, lang, locked, setCheck }: ExProps<'reply'>) {
  const [sel, setSel] = useState<number | null>(null)
  useEffect(() => say(ex.say), [ex.say])
  useEffect(() => {
    setCheck(sel === null ? null : () => ({ ok: sel === ex.ans, solution: ex.opts[ex.ans] }))
  }, [sel, ex, setCheck])
  return (
    <div>
      <h2 className="ex-h">{t(lang, 'reply')}</h2>
      {ex.hide && !locked ? (
        <div className="listen-box">
          <SayBtn text={ex.say} big />
        </div>
      ) : (
        <Bubble>
          <span className="en-big">
            <Tx s={ex.say} />
          </span>{' '}
          <SayBtn text={ex.say} />
          {locked && <span className="rp-tr">{tr(lang, ex.tr)}</span>}
        </Bubble>
      )}
      <Options opts={ex.opts} sel={sel} setSel={setSel} locked={locked} ans={ex.ans} en />
    </div>
  )
}

export function Pick({ ex, lang, locked, setCheck }: ExProps<'pick'>) {
  const [sel, setSel] = useState<number | null>(null)
  useEffect(() => {
    setCheck(sel === null ? null : () => ({ ok: sel === ex.ans, solution: ex.opts[ex.ans] }))
  }, [sel, ex, setCheck])
  return (
    <div>
      <h2 className="ex-h">{t(lang, getState().course === 'zh' ? 'pickChinese' : 'pickEnglish')}</h2>
      <Bubble>
        <span className="native-big">{tr(lang, ex.q)}</span>
      </Bubble>
      <Options opts={ex.opts} sel={sel} setSel={setSel} locked={locked} ans={ex.ans} en />
    </div>
  )
}

/** Word bank: shared by build (translate) and listen (dictation). */
function Bank({ ans, extra, alt, locked, setCheck, speakTiles }: { ans: string; extra: string[]; alt?: string[]; locked: boolean; setCheck: ExProps<'build'>['setCheck']; speakTiles: boolean }) {
  const tiles = useMemo(() => shuffle([...ans.split(' '), ...extra]), [ans, extra])
  const [picked, setPicked] = useState<number[]>([])
  useEffect(() => {
    const said = picked.map((i) => tiles[i]).join(' ')
    setCheck(picked.length ? () => ({ ok: [ans, ...(alt || [])].some((a) => same(a, said)), solution: ans }) : null)
  }, [picked, tiles, ans, alt, setCheck])
  const add = (i: number) => {
    if (locked) return
    setPicked((p) => [...p, i])
    if (speakTiles) say(tiles[i])
    else sfx.tap()
  }
  return (
    <div className="bank">
      <div className="answer-line">
        {picked.map((i, n) => (
          <button key={i} className="tile" disabled={locked} onClick={() => setPicked((p) => p.filter((_, m) => m !== n))}>
            <Tx s={tiles[i]} />
          </button>
        ))}
      </div>
      <div className="tiles">
        {tiles.map((w, i) => (
          <button key={i} className={`tile ${picked.includes(i) ? 'used' : ''}`} disabled={locked || picked.includes(i)} onClick={() => add(i)}>
            <Tx s={w} />
          </button>
        ))}
      </div>
    </div>
  )
}

export function Build({ ex, lang, locked, setCheck }: ExProps<'build'>) {
  return (
    <div>
      <h2 className="ex-h">{t(lang, 'build')}</h2>
      <Bubble>
        <span className="native-big">{tr(lang, ex.q)}</span>
      </Bubble>
      <Bank ans={ex.ans} extra={ex.extra} alt={ex.alt} locked={locked} setCheck={setCheck} speakTiles />
    </div>
  )
}

export function Listen({ ex, lang, locked, setCheck }: ExProps<'listen'>) {
  useEffect(() => {
    const id = setTimeout(() => say(ex.ans), 250)
    return () => clearTimeout(id)
  }, [ex.ans])
  return (
    <div>
      <h2 className="ex-h">{t(lang, 'listen')}</h2>
      <div className="listen-box">
        <SayBtn text={ex.ans} big />
      </div>
      <Bank ans={ex.ans} extra={ex.extra} locked={locked} setCheck={setCheck} speakTiles={false} />
      {locked && <p className="hint">{tr(lang, ex.tr)}</p>}
    </div>
  )
}

export function Fill({ ex, lang, locked, setCheck }: ExProps<'fill'>) {
  const [sel, setSel] = useState<number | null>(null)
  useEffect(() => {
    setCheck(sel === null ? null : () => ({ ok: sel === ex.ans, solution: `${ex.before} ${ex.opts[ex.ans]} ${ex.after}` }))
  }, [sel, ex, setCheck])
  return (
    <div>
      <h2 className="ex-h">{t(lang, 'fill')}</h2>
      <div className="fill">
        <p className="fill-line">
          <Tx s={ex.before} /> <span className={`gap ${sel !== null ? 'on' : ''}`}>{sel !== null ? <Tx s={ex.opts[sel]} /> : ' '}</span> <Tx s={ex.after} />
        </p>
        <p className="hint">{tr(lang, ex.tr)}</p>
      </div>
      <Options opts={ex.opts} sel={sel} setSel={setSel} locked={locked} ans={ex.ans} en={isZh(ex.opts.join(''))} />
    </div>
  )
}

export function Match({ ex, lang, finish }: ExProps<'match'>) {
  const left = useMemo(() => shuffle(ex.pairs.map((p, i) => ({ i, s: p[0] }))), [ex])
  const right = useMemo(() => shuffle(ex.pairs.map((p, i) => ({ i, s: tr(lang, p[1] as L) }))), [ex, lang])
  const [a, setA] = useState<number | null>(null)
  const [b, setB] = useState<number | null>(null)
  const [done, setDone] = useState<number[]>([])
  const [bad, setBad] = useState<[number, number] | null>(null)
  useEffect(() => {
    if (a === null || b === null) return
    if (a === b) {
      sfx.ok()
      const d = [...done, a]
      setDone(d)
      if (d.length === ex.pairs.length) setTimeout(() => finish({ ok: true }), 350)
    } else {
      sfx.bad()
      setBad([a, b])
      setTimeout(() => setBad(null), 500)
    }
    setA(null)
    setB(null)
  }, [a, b]) // eslint-disable-line react-hooks/exhaustive-deps
  const cls = (side: 0 | 1, i: number) =>
    `opt ${done.includes(i) ? 'ok' : ''} ${(side ? b : a) === i ? 'sel' : ''} ${bad && bad[side] === i ? 'bad' : ''}`
  return (
    <div>
      <h2 className="ex-h">{t(lang, 'match')}</h2>
      <div className="match">
        <div>
          {left.map((x) => (
            <button key={x.i} className={cls(0, x.i)} disabled={done.includes(x.i)} onClick={() => (setA(x.i), say(x.s))}>
              <Tx s={x.s} />
            </button>
          ))}
        </div>
        <div>
          {right.map((x) => (
            <button key={x.i} className={cls(1, x.i)} disabled={done.includes(x.i)} onClick={() => (setB(x.i), sfx.tap())}>
              {x.s}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Speak({ ex, lang, locked, setCheck, finish }: ExProps<'speak'>) {
  const [state, setState] = useState<'idle' | 'rec' | 'retry'>('idle')
  const [live, setLive] = useState('')
  const [res, setRes] = useState<Assessment | null>(null)
  const tries = useRef(0)
  const rec = useRef<{ stop: () => void } | null>(null)
  useEffect(() => say(ex.en), [ex.en])
  useEffect(() => () => rec.current?.stop(), [])
  const go = async () => {
    if (state === 'rec') return rec.current?.stop()
    setState('rec')
    setLive('')
    const r = listen(setLive, isZh(ex.en) ? 'zh-CN' : 'en-US')
    rec.current = r
    try {
      const alts = await r.done
      setLive('')
      if (!alts.length) return setState(res ? 'retry' : 'idle')
      const a = assess(ex.en, alts)
      setRes(a)
      setState('idle')
      tries.current++
      const misses = a.words.filter((w) => w.state === 'miss').length
      if (a.score >= 0.75 && misses <= (a.words.length >= 6 ? 1 : 0)) {
        setCheck(() => ({ ok: true }))
        finish({ ok: true })
      } else if (tries.current >= 3) {
        // Recognisers mishear accents: after three tries, move on without a penalty.
        finish({ ok: false, solution: ex.en, noPenalty: true })
      } else {
        setState('retry')
        sfx.bad()
      }
    } catch {
      setLive('')
      setState('idle')
    }
  }
  const weak = res?.words.find((w) => w.state !== 'ok')
  const pct = res ? Math.round(res.score * 100) : 0
  return (
    <div>
      <h2 className="ex-h">{t(lang, 'speak')}</h2>
      <Bubble>
        <span className="en-big sw-row">
          {(res?.words ?? ex.en.split(/\s+/).map((text) => ({ text, state: '' as const, said: undefined }))).map((w, i) => (
            <button key={i} className={`sw ${w.state}`} onClick={() => say(bareWord(w.text), true)}>
              <Tx s={w.text} />
              {w.said && <small>{w.said}</small>}
            </button>
          ))}
        </span>{' '}
        <SayBtn text={ex.en} />
        <span className="sub">{tr(lang, ex.tr)}</span>
      </Bubble>
      {canListen ? (
        <>
          <button className={`mic ${state === 'rec' ? 'rec' : ''}`} onClick={go} disabled={locked}>
            <Mic size={30} />
            {state === 'rec' ? t(lang, 'listening') : t(lang, 'tapToSpeak')}
          </button>
          {state === 'rec' && live && <p className="heard live">“{live}”</p>}
          {res && state !== 'rec' && (
            <div className="pron">
              <div className="pron-top">
                <b className={pct >= 90 ? 'great' : pct >= 75 ? 'good' : 'low'}>
                  {t(lang, pct >= 90 ? 'pronGreat' : pct >= 75 ? 'pronGood' : 'pronAlmost')}
                </b>
                <span>{pct}%</span>
              </div>
              <div className="pron-bar">
                <i style={{ width: `${pct}%` }} />
              </div>
              {weak && (
                <p className="pron-tip">
                  <button className="sw-tip" onClick={() => say(bareWord(weak.text), true)}>
                    <Speaker size={16} /> <Tx s={bareWord(weak.text)} />
                  </button>{' '}
                  {t(lang, tipFor(weak.text))}
                </p>
              )}
              {!locked && <p className="pron-hint">{t(lang, state === 'retry' ? 'tryAgain' : 'tapWord')}</p>}
            </div>
          )}
        </>
      ) : (
        <p className="hint">{t(lang, 'noMic')}</p>
      )}
      {!locked && (
        <button className="link" onClick={() => finish({ ok: true, noPenalty: true, skip: true })}>
          {t(lang, 'cantSpeak')}
        </button>
      )}
    </div>
  )
}

/** A short text with questions: all must be answered, then checked together. */
export function Read({ ex, lang, locked, setCheck }: ExProps<'read'>) {
  const [sel, setSel] = useState<(number | null)[]>(() => ex.qs.map(() => null))
  const [showTr, setShowTr] = useState(false)
  useEffect(() => {
    setCheck(
      sel.every((x) => x !== null)
        ? () => {
            const ok = ex.qs.every((q, i) => sel[i] === q.ans)
            const fix = ex.qs.flatMap((q, i) => (sel[i] === q.ans ? [] : [`${i + 1}. ${q.opts[q.ans]}`]))
            return { ok, solution: fix.join(' · ') }
          }
        : null,
    )
  }, [sel, ex, setCheck])
  const paras = (s: string) => s.split('\n').filter(Boolean)
  return (
    <div className="ex-read">
      <h2 className="ex-h">
        <span className="pill violet">{t(lang, 'reading')}</span> <span className="rd-task">{t(lang, 'readTask')}</span>
      </h2>
      <article className="rd-text">
        <header>
          <h3>{ex.title}</h3>
          <SayBtn text={ex.text.replace(/\n/g, ' ')} />
          <button className={`rd-tr ${showTr ? 'on' : ''}`} onClick={() => setShowTr((v) => !v)} aria-pressed={showTr}>
            {t(lang, showTr ? 'hideTr' : 'showTr')}
          </button>
        </header>
        {paras(ex.text).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        {showTr && (
          <div className="rd-trans">
            {paras(tr(lang, ex.tr)).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        )}
      </article>
      <ol className="rd-qs">
        {ex.qs.map((q, qi) => (
          <li key={qi}>
            <b>{q.q}</b>
            <small>{tr(lang, q.qtr)}</small>
            <div className="rd-opts">
              {q.opts.map((o, oi) => {
                const st = locked ? (oi === q.ans ? 'ok' : sel[qi] === oi ? 'bad' : '') : sel[qi] === oi ? 'sel' : ''
                return (
                  <button key={oi} className={`chip ${st}`} disabled={locked} aria-pressed={sel[qi] === oi} onClick={() => setSel((a) => a.map((x, j) => (j === qi ? oi : x)))}>
                    {o}
                  </button>
                )
              })}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
