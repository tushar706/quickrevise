import { useNavigate, Link } from 'react-router-dom'
import { SUBJECTS, BLOG_POSTS } from '../data'
import s from './Home.module.css'

export default function Home() {
  const nav = useNavigate()
  return (
    <div className={`wrap enter ${s.home}`}>

      {/* HERO */}
      <section className={s.hero}>
        <div className={s.glow} />
        <div className={s.tag}><i className="bi bi-lightning-fill" /> GATE 2025 · Last Minute Revision</div>
        <h1>Revise <em>Formulas &amp; Concepts</em><br />in Minutes</h1>
        <p>Topic-wise revision cards for Mechanical &amp; CS. Built for GATE aspirants who mean business.</p>
        <div className={s.heroBtns}>
          <button className="btn btn-blue" onClick={() => nav('/revision')}><i className="bi bi-play-fill" /> Start Revising</button>
          <button className="btn btn-outline" onClick={() => nav('/pyq')}><i className="bi bi-archive" /> Browse PYQs</button>
        </div>
      </section>

      {/* STATS STRIP */}
      <div className={s.stats}>
        {[['145','Concepts Revised'],['85','Formulas Learned'],['2,400+','Total Formulas'],['12','Subjects'],['2','Completed']].map(([n,l],i) => (
          <div key={i} className={s.statItem}>
            <span className={s.statN}>{n}</span>
            <span className={s.statL}>{l}</span>
          </div>
        ))}
      </div>

      {/* SUBJECTS */}
      <div className={s.secHead}>
        <div>
          <div className="sec-title">Choose Your Branch</div>
          <div className="sec-sub">Select your engineering discipline</div>
        </div>
      </div>
      <div className={s.subjectGrid}>
        {Object.entries(SUBJECTS).map(([id, subj]) => (
          <div key={id} className={s.subjCard} onClick={() => nav(`/revision?subject=${id}`)}>
            <div className={s.subjIcon}>{subj.icon}</div>
            <div className={s.subjName}>{subj.name}</div>
            <div className={s.subjMeta}>{subj.meta}</div>
            <div className={s.progBar}><div className={s.progFill} style={{ width: `${subj.progress}%` }} /></div>
            <div className={s.progPct}>{subj.progress}% completed</div>
            <div className={s.chips}>{subj.chips.map(c => <span key={c} className="chip">{c}</span>)}</div>
            <button className={s.startBtn}>View Topics →</button>
          </div>
        ))}
        <div className={`${s.subjCard} ${s.soon}`}>
          <div className={s.subjIcon}>⚡</div>
          <div className={s.subjName}>Electrical Engineering</div>
          <div className={s.subjMeta}>Coming Soon — Q2 2025</div>
          <div className={s.chips}><span className="chip">Networks</span><span className="chip">Machines</span><span className="chip">Power</span></div>
          <button className={s.startBtn} disabled>Coming Soon</button>
        </div>
      </div>

      {/* BLOG STRIP */}
      <div className={s.blogStrip}>
        <div className={s.blogStripHead}>
          <div>
            <div className="sec-title">From the Blog</div>
            <div className="sec-sub">GATE tips, strategies &amp; concept deep-dives</div>
          </div>
          <Link to="/blog" className="btn btn-outline btn-sm">View All <i className="bi bi-arrow-right" /></Link>
        </div>
        <div className={s.blogGrid}>
          {BLOG_POSTS.slice(0, 3).map(p => (
            <div key={p.id} className={s.blogCard} onClick={() => nav(`/blog/${p.id}`)}>
              <div className={s.blogCover}><span>{p.emoji}</span></div>
              <div className={s.blogBody}>
                <div className={s.blogCat}><i className="bi bi-tag" /> {p.categoryLabel}</div>
                <div className={s.blogTitle}>{p.title}</div>
                <div className={s.blogExcerpt}>{p.excerpt}</div>
                <div className={s.blogMeta}>
                  <span className={s.blogAuthorRow}>
                    <span className={s.blogAvatar} style={{ background: p.authorColor }}>{p.authorInitials}</span>
                    {p.author}
                  </span>
                  <span className={s.readTime}>{p.readTime}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
