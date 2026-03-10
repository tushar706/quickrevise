import { useState } from 'react'
import { Link } from 'react-router-dom'
import { QUIZ } from '../data'
import { useToast } from '../components/Toast'
import s from './Quiz.module.css'

export default function Quiz() {
  const toast = useToast()
  const [idx,      setIdx]      = useState(0)
  const [selected, setSelected] = useState(null)
  const [revealed, setRevealed] = useState(false)
  const [score,    setScore]    = useState(0)
  const [done,     setDone]     = useState(0)

  const q = QUIZ[idx]

  function pick(i) { if (!revealed) setSelected(i) }

  function reveal() {
    if (revealed) { advance(); return }
    if (selected === null) { toast('Select an option first!', 'bi-exclamation-circle'); return }
    setRevealed(true); setDone(d => d + 1)
    if (selected === q.ans) { setScore(x => x + 1); toast('✓ Correct!', 'bi-check-circle-fill', '#10b981') }
    else toast('✗ Wrong — review this!', 'bi-x-circle', '#ef4444')
  }

  function advance() {
    setIdx(i => (i + 1) % QUIZ.length)
    setSelected(null); setRevealed(false)
  }

  return (
    <div className={`wrap enter ${s.wrap}`}>
      <div className="bc">
        <Link to="/">Home</Link> <span>›</span>
        <Link to="/revision">Revision</Link> <span>›</span>
        <span className="bc-cur">Quiz Mode</span>
      </div>

      <div className={s.layout}>
        {/* Sidebar */}
        <div className={s.side}>
          <div className={s.score}>
            <div className={s.scoreNum}>{score}</div>
            <div className={s.scoreLabel}>Correct</div>
          </div>
          <div className={s.scoreDivider} />
          <div className={s.score}>
            <div className={s.scoreNum} style={{ color: 'var(--red)' }}>{done - score}</div>
            <div className={s.scoreLabel}>Wrong</div>
          </div>
          <div className={s.scoreDivider} />
          <div className={s.score}>
            <div className={s.scoreNum} style={{ color: 'var(--text2)' }}>{QUIZ.length - idx - 1}</div>
            <div className={s.scoreLabel}>Left</div>
          </div>

          <div className={s.topicList}>
            {QUIZ.map((q, i) => (
              <div key={i} className={`${s.topicDot} ${i === idx ? s.topicCur : ''} ${i < idx ? s.topicDone : ''}`} />
            ))}
          </div>
        </div>

        {/* Main card */}
        <div className={s.main}>
          <div className={s.topBar}>
            <div className={s.counter}>
              <i className="bi bi-lightning" />
              <span>Card {idx + 1} / {QUIZ.length}</span>
              <span className="badge badge-blue">{q.topic}</span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-outline btn-sm" onClick={() => { setIdx(i => (i - 1 + QUIZ.length) % QUIZ.length); setSelected(null); setRevealed(false) }}>
                <i className="bi bi-arrow-left" />
              </button>
              <button className="btn btn-outline btn-sm" onClick={advance}>
                <i className="bi bi-arrow-right" />
              </button>
            </div>
          </div>

          <div className={s.progLine}>
            <div className="prog-track" style={{ flex: 1 }}>
              <div className="prog-fill" style={{ width: `${(idx + 1) / QUIZ.length * 100}%` }} />
            </div>
            <span className={s.progTxt}>{Math.round((idx + 1) / QUIZ.length * 100)}%</span>
          </div>

          <div className={s.question}>{q.q}</div>

          <div className={s.options}>
            {q.opts.map((opt, i) => {
              let cls = s.opt
              if (revealed) {
                if (i === q.ans) cls = `${s.opt} ${s.correct}`
                else if (i === selected) cls = `${s.opt} ${s.wrong}`
              } else if (i === selected) {
                cls = `${s.opt} ${s.optSel}`
              }
              return (
                <div key={i} className={cls} onClick={() => pick(i)}>
                  <div className={s.radio}>
                    {revealed && i === q.ans   && <i className="bi bi-check-lg" />}
                    {revealed && i === selected && i !== q.ans && <i className="bi bi-x-lg" />}
                    {!revealed && i === selected && <div className={s.dot} />}
                  </div>
                  <span>{opt}</span>
                </div>
              )
            })}
          </div>

          <div className={s.foot}>
            <span className={s.footHint}>{revealed ? 'Tap "Next" to continue' : 'Select an option then reveal'}</span>
            <button className={`btn btn-blue ${s.revealBtn}`} onClick={reveal}>
              {revealed ? 'Next Question →' : 'Reveal Answer'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
