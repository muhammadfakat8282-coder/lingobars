import { useStore } from '../store'
import { annotate, isZh } from '../zh'

/**
 * Text in the language being learnt. English is shown as it is; Chinese without the word
 * spaces of the course files, with pinyin over each character (unless the learner hid it).
 */
export function Tx({ s, py }: { s: string; py?: boolean }) {
  const st = useStore()
  if (!isZh(s)) return <>{s}</>
  const show = py ?? st.py
  const segs = annotate(s)
  if (!show) return <span className="zh">{segs.map((x) => x.ch).join('')}</span>
  return (
    <span className="zh">
      {segs.map((x, i) =>
        x.py ? (
          <ruby key={i}>
            {x.ch}
            <rt>{x.py}</rt>
          </ruby>
        ) : (
          <span key={i} className="zh-p">
            {x.ch}
          </span>
        ),
      )}
    </span>
  )
}
