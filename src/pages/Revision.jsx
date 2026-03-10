import { useState, useMemo } from 'react'
import { useSearchParams, Link, useNavigate } from 'react-router-dom'
import { SUBJECTS } from '../data'
import { useToast } from '../components/Toast'
import s from './Revision.module.css'

function FormulaCard({ f, cardKey, learned, pinned, onLearn, onPin }) {
  return (
    <div className={`${s.card} ${learned ? s.learned : ''} ${pinned ? s.pinned : ''}`}>
      <div className={s.cardHead}>
        <div>
          <div className={s.cardName}>{f.name}</div>
          <span className="badge badge-blue">{f.tag}</span>
        </div>
        <div className={s.cardActions}>
          <button className={`${s.iconBtn} ${pinned ? s.pinnedBtn : ''}`} onClick={() => onPin(cardKey)} title="Bookmark">
            <i className={`bi bi-bookmark${pinned ? '-fill' : ''}`} />
          </button>
          <Link to="/quiz" className={s.iconBtn} title="Quiz"><i className="bi bi-lightning" /></Link>
        </div>
      </div>
      <div className={s.formula}>{f.formula}</div>
      <p className={s.desc}>{f.desc}</p>
      <div className={s.cardFoot}>
        <button className={`${s.learnBtn} ${learned ? s.done : ''}`} onClick={() => onLearn(cardKey)}>
          {learned ? '✓ Learned' : 'Mark as Learned'}
        </button>
      </div>
    </div>
  )
}

export default function Revision() {
  const [params]     = useSearchParams()
  const nav          = useNavigate()
  const toast        = useToast()
  const [subj, setSubj]       = useState(params.get('subject') || 'cs')
  const [topicIdx, setTopic]  = useState(0)
  const [search, setSearch]   = useState('')

  const [learned, setLearned] = useState(() => new Set(JSON.parse(localStorage.getItem('qr_learned') || '[]')))
  const [pinned,  setPinned]  = useState(() => new Set(JSON.parse(localStorage.getItem('qr_pinned')  || '[]')))

  const subject = SUBJECTS[subj]
  const topic   = subject.topics[topicIdx]
  const allCount = subject.topics.reduce((a, t) => a + t.formulas.length, 0)

  const filtered = useMemo(() =>
    topic.formulas.filter(f =>
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.formula.toLowerCase().includes(search.toLowerCase())
    ), [topic, search])

  function toggleLearn(k) {
    const next = new Set(learned)
    if (next.has(k)) { next.delete(k); toast('Unmarked', 'bi-circle') }
    else              { next.add(k);   toast('✓ Marked as Learned!', 'bi-check-circle-fill', '#10b981') }
    setLearned(next)
    localStorage.setItem('qr_learned', JSON.stringify([...next]))
  }

  function togglePin(k) {
    const next = new Set(pinned)
    if (next.has(k)) { next.delete(k); toast('Unpinned', 'bi-bookmark') }
    else              { next.add(k);   toast('📌 Pinned!', 'bi-bookmark-fill', '#f59e0b') }
    setPinned(next)
    localStorage.setItem('qr_pinned', JSON.stringify([...next]))
  }

  return (
    <div className={`wrap enter ${s.wrap}`}>
      <div className="bc">
        <Link to="/">Home</Link> <span>›</span>
        <span className="bc-cur">{subject.name}</span> <span>›</span>
        <span className="bc-cur">{topic.name}</span>
      </div>

      {/* Progress */}
      <div className={s.progWrap}>
        <div className={s.progLabel}>
          <span>Overall Progress</span>
          <span>{learned.size} / {allCount} Revised</span>
        </div>
        <div className="prog-track">
          <div className="prog-fill" style={{ width: `${Math.min(100, (learned.size / allCount) * 100).toFixed(0)}%` }} />
        </div>
      </div>

      <div className={s.layout}>
        {/* Sidebar */}
        <aside className={s.sidebar}>
          <div className={s.subjSwitcher}>
            {Object.entries(SUBJECTS).map(([k, v]) => (
              <button key={k}
                className={`${s.subjBtn} ${k === subj ? s.subjBtnActive : ''}`}
                onClick={() => { setSubj(k); setTopic(0) }}>
                {v.icon} {v.name.split(' ')[0]}
              </button>
            ))}
          </div>
          <div className={s.sbLabel}>Topics</div>
          {subject.topics.map((t, i) => (
            <div key={i} className={`${s.sbRow} ${i === topicIdx ? s.sbActive : ''}`} onClick={() => setTopic(i)}>
              <i className="bi bi-book" />
              <span>{t.name}</span>
              <span className={s.sbCount}>{t.formulas.length}</span>
            </div>
          ))}
        </aside>

        {/* Main */}
        <div>
          <div className={s.mainHead}>
            <div>
              <div className={s.topicTitle}>{topic.name}</div>
              <div className={s.topicSub}>{topic.count} Concepts · {topic.formulas.length} Formulas</div>
            </div>
            <div className={s.searchBox}>
              <i className="bi bi-search" />
              <input className="fi" placeholder="Search formulas…" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>

          {filtered.length === 0
            ? <div className={s.empty}><i className="bi bi-search" /><p>No results.</p></div>
            : filtered.map((f, i) => {
                const k = `${subj}-${topicIdx}-${i}`
                return <FormulaCard key={f.id} f={f} cardKey={k} learned={learned.has(k)} pinned={pinned.has(k)} onLearn={toggleLearn} onPin={togglePin} />
              })
          }
        </div>
      </div>
    </div>
  )
}
