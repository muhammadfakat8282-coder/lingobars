import { useEffect, useMemo, useRef, useState } from 'react'
import type { UiLang } from '../types'
import { t, tr } from '../i18n'
import { finishGame, getState, useStore } from '../store'
import { markActive } from '../reminder'
import { say, sfx } from '../speech'
import { GAMES, LIVES, MATCH_SECONDS, gameWords, gameXp, optionsFor, shuffle, type GameId } from '../games'
import { learnt, type Word } from '../review'
import { Tx } from '../components/Tx'
import { Mascot } from '../components/Mascot'
import { Close, Gem, Heart, Speaker } from '../components/Icons'

const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window

/** The list of games, with each one's best score. */
export function Games({ onPlay }: { onPlay: (id: GameId) => void }) {
  const s = useStore()
  const lang = s.ui!
  const few = learnt(s).length < 12
  return (
    <div className="games">
      <h2 className="w-h">{t(lang, 'gamesT')}</h2>
      <p className="w-sub">{t(lang, few ? 'gamesFew' : 'gamesTx')}</p>
      <div className="g-list">
        {GAMES.map((g) => {
          const off = g.id === 'listen' && !canSpeak
          return (
            <button key={g.id} className={`g-card gc-${g.id}`} disabled={off} onClick={() => onPlay(g.id)}>
              <span className="g-ic" aria-hidden="true">
                {g.icon}
              </span>
              <span className="g-tx">
                <b>{tr(lang, g.name)}</b>
                <small>{tr(lang, g.tx)}</small>
                {!!s.games?.[g.id] && (
                  <em>
                    🏆 {t(lang, 'gBest')}: {s.games[g.id]}
                  </em>
                )}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

/** One round of a game, then its result. */
export function GameRun({ id, lang, onExit }: { id: GameId; lang: UiLang; onExit: () => void }) {
  const [round, setRound] = useState(0)
  const [end, setEnd] = useState<null | { score: number; best: number; xp: number }>(null)
  const over = (score: number) => {
    const best = getState().games?.[id] ?? 0
    const xp = gameXp(score)
    finishGame(id, score, xp)
    if (xp) markActive()
    sfx.done()
    setEnd({ score, best, xp })
  }
  if (end) return <GameEnd lang={lang} {...end} onAgain={() => (setEnd(null), setRound((r) => r + 1))} onExit={onExit} />
  const G = id === 'rain' ? Rain : id === 'match' ? Match : Listen
  return <G key={round} lang={lang} onExit={onExit} onOver={over} />
}

type Props = { lang: UiLang; onExit: () => void; onOver: (score: number) => void }

/** The bar over a game: leave, the score, and lives or time. */
function Top({ onExit, score, lives, secs }: { onExit: () => void; score: number; lives?: number; secs?: number }) {
  return (
    <header className="g-top">
      <button className="icon-btn" onClick={onExit} aria-label="×">
        <Close size={26} />
      </button>
      <b className="g-score">
        <Gem size={22} /> {score}
      </b>
      {lives !== undefined && (
        <span className="g-lives" aria-label={String(lives)}>
          {Array.from({ length: LIVES }, (_, i) => (
            <Heart key={i} size={24} className={i < lives ? 'on' : ''} />
          ))}
        </span>
      )}
      {secs !== undefined && <span className={`g-time ${secs <= 10 ? 'low' : ''}`}>⏱ {secs}</span>}
    </header>
  )
}

/** Cycles through the words: a new shuffle each time they run out. */
const useDeck = () => {
  const words = useMemo(() => gameWords(getState()), [])
  const deck = useRef<Word[]>([])
  const next = () => {
    if (!deck.current.length) deck.current = shuffle(words)
    return deck.current.pop()!
  }
  return { words, next }
}

/** Word rain: the word falls; choose its meaning before it lands. */
function Rain({ lang, onExit, onOver }: Props) {
  const { words, next } = useDeck()
  const [w, setW] = useState(next)
  const opts = useMemo(() => optionsFor(w, words, 3), [w, words])
  const [n, setN] = useState(0)
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(LIVES)
  const [fb, setFb] = useState<null | { pick: string | null }>(null)
  const dur = Math.max(2.4, 7 - score * 0.22)
  useEffect(() => say(w.en), [w])
  const go = () => (setFb(null), setW(next()), setN((x) => x + 1))
  const miss = (pick: string | null) => {
    sfx.bad()
    setFb({ pick })
    const left = lives - 1
    setLives(left)
    setTimeout(() => (left <= 0 ? onOver(score) : go()), 900)
  }
  const answer = (o: Word) => {
    if (fb) return
    if (o.key !== w.key) return miss(o.key)
    sfx.ok()
    setScore((x) => x + 1)
    setFb({ pick: o.key })
    setTimeout(go, 280)
  }
  return (
    <div className="game">
      <Top onExit={onExit} score={score} lives={lives} />
      <div className="rain-field">
        <div key={n} className={`rain-word ${fb ? (fb.pick === w.key ? 'hit' : 'miss') : ''}`} style={{ animationDuration: `${dur}s` }} onAnimationEnd={() => !fb && miss(null)}>
          <Tx s={w.en} />
        </div>
      </div>
      <div className="g-opts">
        {opts.map((o) => (
          <button key={o.key} className={`opt ${fb && o.key === w.key ? 'ok' : ''} ${fb && fb.pick === o.key && o.key !== w.key ? 'bad' : ''}`} disabled={!!fb} onClick={() => answer(o)}>
            {tr(lang, o.tr)}
          </button>
        ))}
      </div>
    </div>
  )
}

/** Pairs against the clock: five words and their meanings at a time. */
function Match({ lang, onExit, onOver }: Props) {
  const { next } = useDeck()
  const batch = () => {
    const ws: Word[] = []
    while (ws.length < 5) {
      const w = next()
      if (!ws.some((o) => o.key === w.key)) ws.push(w)
    }
    return { left: ws, right: shuffle(ws) }
  }
  const [b, setB] = useState(batch)
  const [gone, setGone] = useState<Set<string>>(new Set())
  const [sel, setSel] = useState<{ side: 'l' | 'r'; key: string } | null>(null)
  const [bad, setBad] = useState<string[]>([])
  const [score, setScore] = useState(0)
  const [secs, setSecs] = useState(MATCH_SECONDS)
  const scoreRef = useRef(0)
  scoreRef.current = score
  useEffect(() => {
    const id = setInterval(() => setSecs((x) => x - 1), 1000)
    return () => clearInterval(id)
  }, [])
  useEffect(() => {
    if (secs <= 0) onOver(scoreRef.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secs <= 0])
  const tap = (side: 'l' | 'r', key: string) => {
    if (secs <= 0 || gone.has(key)) return
    if (side === 'l') say(b.left.find((w) => w.key === key)!.en)
    if (!sel || sel.side === side) return setSel({ side, key })
    if (sel.key === key) {
      sfx.ok()
      const g = new Set(gone).add(key)
      setScore((x) => x + 1)
      setSel(null)
      if (g.size === b.left.length) setTimeout(() => (setB(batch()), setGone(new Set())), 250)
      setGone(g)
    } else {
      sfx.bad()
      setBad([sel.key + sel.side, key + side])
      setSecs((x) => Math.max(0, x - 2))
      setSel(null)
      setTimeout(() => setBad([]), 400)
    }
  }
  const cls = (side: 'l' | 'r', key: string) => `tile g-tile ${gone.has(key) ? 'gone' : ''} ${sel?.side === side && sel.key === key ? 'sel' : ''} ${bad.includes(key + side) ? 'bad' : ''}`
  return (
    <div className="game">
      <Top onExit={onExit} score={score} secs={Math.max(0, secs)} />
      <div className="g-match">
        <div>
          {b.left.map((w) => (
            <button key={w.key} className={cls('l', w.key)} disabled={gone.has(w.key)} onClick={() => tap('l', w.key)}>
              <Tx s={w.en} />
            </button>
          ))}
        </div>
        <div>
          {b.right.map((w) => (
            <button key={w.key} className={cls('r', w.key)} disabled={gone.has(w.key)} onClick={() => tap('r', w.key)}>
              {tr(lang, w.tr)}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

/** Hear a word and choose its meaning; three mistakes end the game. */
function Listen({ lang, onExit, onOver }: Props) {
  const { words, next } = useDeck()
  const [w, setW] = useState(next)
  const opts = useMemo(() => optionsFor(w, words, 4), [w, words])
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(LIVES)
  const [fb, setFb] = useState<null | { pick: string }>(null)
  useEffect(() => {
    const id = setTimeout(() => say(w.en), 250)
    return () => clearTimeout(id)
  }, [w])
  const go = () => (setFb(null), setW(next()))
  const answer = (o: Word) => {
    if (fb) return
    setFb({ pick: o.key })
    if (o.key === w.key) {
      sfx.ok()
      setScore((x) => x + 1)
      setTimeout(go, 450)
    } else {
      sfx.bad()
      const left = lives - 1
      setLives(left)
      setTimeout(() => (left <= 0 ? onOver(score) : go()), 1200)
    }
  }
  return (
    <div className="game">
      <Top onExit={onExit} score={score} lives={lives} />
      <div className="g-listen">
        <button className="g-play" onClick={() => say(w.en)} aria-label={t(lang, 'gHear')}>
          <Speaker size={54} />
        </button>
        {fb && (
          <p className="g-reveal">
            <Tx s={w.en} />
          </p>
        )}
      </div>
      <div className="g-opts">
        {opts.map((o) => (
          <button key={o.key} className={`opt ${fb && o.key === w.key ? 'ok' : ''} ${fb && fb.pick === o.key && o.key !== w.key ? 'bad' : ''}`} disabled={!!fb} onClick={() => answer(o)}>
            {tr(lang, o.tr)}
          </button>
        ))}
      </div>
    </div>
  )
}

function GameEnd({ lang, score, best, xp, onAgain, onExit }: { lang: UiLang; score: number; best: number; xp: number; onAgain: () => void; onExit: () => void }) {
  const record = score > best && best > 0
  return (
    <div className="results">
      <Mascot mood={score ? 'happy' : 'sad'} size={150} className={score ? 'hop' : ''} />
      <h1>{record ? `🏆 ${t(lang, 'gRecord')}` : t(lang, 'gOver')}</h1>
      <div className="cards">
        <div className="sc violet">
          <small>{t(lang, 'gScore')}</small>
          <b>{score}</b>
        </div>
        <div className="sc teal">
          <small>{t(lang, 'gBest')}</small>
          <b>🏆 {Math.max(best, score)}</b>
        </div>
        <div className="sc apricot">
          <small>XP</small>
          <b>
            <Gem size={22} /> +{xp}
          </b>
        </div>
      </div>
      <button className="btn primary" onClick={onAgain}>
        {t(lang, 'gAgain')}
      </button>
      <button className="btn ghost" onClick={onExit}>
        {t(lang, 'back')}
      </button>
    </div>
  )
}
