import { SUBJECTS } from '../data'
import s from './Progress.module.css'

const STATS = [
  { icon: 'bi-book', label: 'Formulas Learned', value: '85', color: 'var(--blue-lt)' },
  { icon: 'bi-check-circle', label: 'Topics Completed', value: '4', color: 'var(--green)' },
  { icon: 'bi-lightning', label: 'Quiz Score', value: '72%', color: 'var(--amber)' },
  { icon: 'bi-fire', label: 'Day Streak', value: '12', color: 'var(--red)' },
]

export default function Progress() {
  const allTopics = Object.values(SUBJECTS).flatMap(s => s.topics)

  return (
    <div className={`wrap enter ${s.wrap}`}>
      <div className={s.header}>
        <div className="sec-title">My Progress</div>
        <div className="sec-sub">Track your revision across all subjects and topics</div>
      </div>

      {/* Stat cards */}
      <div className={s.statsGrid}>
        {STATS.map(st => (
          <div key={st.label} className={s.statCard}>
            <div className={s.statIcon} style={{ color: st.color }}><i className={`bi ${st.icon}`} /></div>
            <div className={s.statVal} style={{ color: st.color }}>{st.value}</div>
            <div className={s.statLabel}>{st.label}</div>
          </div>
        ))}
      </div>

      {/* Overall bar */}
      <div className={s.overallCard}>
        <div className={s.overallHead}>
          <span>Overall Completion</span>
          <span className={s.overallPct}>14%</span>
        </div>
        <div className="prog-track" style={{ height: 8 }}>
          <div className="prog-fill" style={{ width: '14%' }} />
        </div>
        <div className={s.overallSub}>145 of 1,020 concepts revised</div>
      </div>

      {/* Topic-wise */}
      <div className={s.topicSection}>
        <div className={s.topicHeader}>Topic-wise Progress</div>
        {allTopics.map((t, i) => {
          const pct = Math.floor(Math.random() * 75 + 5) // demo data
          return (
            <div key={i} className={s.topicRow}>
              <div className={s.topicName}>{t.name}</div>
              <div className={s.topicBar}>
                <div className="prog-track" style={{ flex: 1 }}>
                  <div className="prog-fill" style={{ width: `${pct}%` }} />
                </div>
                <span className={s.topicPct}>{pct}%</span>
              </div>
              <div className={s.topicCount}>{Math.floor(t.count * pct / 100)} / {t.count}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
