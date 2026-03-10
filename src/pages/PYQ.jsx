import { useState } from 'react'
import { PYQ_DATA } from '../data'
import s from './PYQ.module.css'

const DIFF_COLOR = { EASY: 'badge-green', MEDIUM: 'badge-amber', HARD: 'badge-red' }

export default function PYQ() {
  const [subj,   setSubj]   = useState('cs')
  const [search, setSearch] = useState('')
  const [open,   setOpen]   = useState(null)

  const filtered = PYQ_DATA.filter(p =>
    p.subject === subj &&
    (p.question.toLowerCase().includes(search.toLowerCase()) || search === '')
  )

  return (
    <div className={`wrap enter ${s.wrap}`}>
      <div className={s.header}>
        <div>
          <div className="sec-title">PYQ Browser</div>
          <div className="sec-sub">Previous Year Questions — GATE 2021–2024</div>
        </div>
        <div className={s.controls}>
          <div className={s.tabs}>
            {['cs','me'].map(t => (
              <button key={t} className={`${s.tab} ${subj === t ? s.tabActive : ''}`} onClick={() => setSubj(t)}>
                {t === 'cs' ? '💻 CS' : '⚙️ ME'}
              </button>
            ))}
          </div>
          <div className={s.searchBox}>
            <i className="bi bi-search" />
            <input className="fi" placeholder="Search questions…" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>
      </div>

      <div className={s.count}>Showing {filtered.length} questions</div>

      {filtered.length === 0
        ? <div className={s.empty}><i className="bi bi-search" /><p>No questions found.</p></div>
        : filtered.map(p => (
          <div key={p.id} className={s.card} onClick={() => setOpen(open === p.id ? null : p.id)}>
            <div className={s.cardTop}>
              <div className={s.yearRow}>
                <span className={s.year}>{p.year}</span>
                <span className={`badge ${DIFF_COLOR[p.difficulty]}`}>{p.difficulty}</span>
                {p.tags.map(t => <span key={t} className="chip">{t}</span>)}
              </div>
              <i className={`bi bi-chevron-${open === p.id ? 'up' : 'down'} ${s.chevron}`} />
            </div>
            <div className={s.question}>{p.question}</div>
            {open === p.id && (
              <div className={s.answer}>
                <i className="bi bi-check-circle-fill" style={{ color: 'var(--green)', flexShrink: 0 }} />
                <span>{p.answer}</span>
              </div>
            )}
          </div>
        ))
      }
    </div>
  )
}
