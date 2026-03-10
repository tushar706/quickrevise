import { useNavigate, Link } from 'react-router-dom'
import { SUBJECTS, BLOG_POSTS } from '../data'
import s from './Home.module.css'

export default function Home() {
  const nav = useNavigate()
  return (
    <div className={`wrap enter ${s.home}`}>

      {/* HERO */}

      <section className={s.hero}>
        <div className={s.heroBg} />
        <div className={s.glow} />
        {/* Floating SVGs and Tech Elements */}
        <div className={s.floatingElements}>
          {/* Mechanical Gear */}
          <svg className={s.gear} width="60" height="60" viewBox="0 0 60 60" fill="none"><circle cx="30" cy="30" r="20" stroke="#00eaff" strokeWidth="2"/><g stroke="#00eaff" strokeWidth="2"><line x1="30" y1="10" x2="30" y2="0"/><line x1="30" y1="50" x2="30" y2="60"/><line x1="10" y1="30" x2="0" y2="30"/><line x1="50" y1="30" x2="60" y2="30"/></g></svg>
          {/* Circuit Board */}
          <svg className={s.circuit} width="80" height="40" viewBox="0 0 80 40" fill="none"><rect x="10" y="10" width="60" height="20" rx="4" stroke="#00eaff" strokeWidth="1.5"/><line x1="40" y1="10" x2="40" y2="30" stroke="#00eaff" strokeWidth="1.5"/><circle cx="20" cy="20" r="2" fill="#00eaff"/><circle cx="60" cy="20" r="2" fill="#00eaff"/></svg>
          {/* Control System Block Diagram */}
          <svg className={s.block} width="60" height="30" viewBox="0 0 60 30" fill="none"><rect x="5" y="10" width="20" height="10" rx="2" stroke="#00eaff" strokeWidth="1.5"/><rect x="35" y="10" width="20" height="10" rx="2" stroke="#00eaff" strokeWidth="1.5"/><line x1="25" y1="15" x2="35" y2="15" stroke="#00eaff" strokeWidth="1.5"/></svg>
          {/* Thermodynamics Equation */}
          <div className={s.equation}>
            <span>ΔS = ∫<sub>rev</sub> δQ/T</span>
          </div>
          {/* Programming Brackets */}
          <div className={s.codeBrackets}>{'{'} <span style={{color:'#00eaff'}}>x = f(y);</span> {'}'}</div>
        </div>
        <div className={s.tag}><i className="bi bi-lightning-fill" /> GATE 2025 · Last Minute Revision</div>
        <h1>
          <span className={s.cyanGlow}>Revise <em>Formulas & Concepts</em></span><br />
          <span className={s.neonBlue}>in Minutes</span>
        </h1>
        <p className={s.heroDesc}>Topic-wise revision cards for Mechanical & CS.<br />Built for GATE aspirants who mean business.</p>
        <div className={s.heroBtns}>
          <button className="btn btn-blue" onClick={() => nav('/revision')}><i className="bi bi-play-fill" /> Start Revising</button>
          <button className="btn btn-outline" onClick={() => nav('/pyq')}><i className="bi bi-archive" /> Browse PYQs</button>
        </div>


      </section>



      {/* SEARCH ROW SECTION */}
      <section className={s.searchRowSection}>
        <form className={s.searchRowForm} onSubmit={e => e.preventDefault()}>
          <select className={s.dropdown} defaultValue="">
            <option value="" disabled>Branch</option>
            <option value="ME">Mechanical</option>
            <option value="CS">Computer Science</option>
            <option value="ECE">Electronics</option>
            <option value="EE">Electrical</option>
          </select>
          <select className={s.dropdown} defaultValue="">
            <option value="" disabled>Subject</option>
            <option value="Thermodynamics">Thermodynamics</option>
            <option value="Control Systems">Control Systems</option>
            <option value="Programming">Programming</option>
            <option value="Digital Logic">Digital Logic</option>
            <option value="Mechanics">Mechanics</option>
            <option value="Networks">Networks</option>
          </select>
          <input className={s.simpleSearchInput} type="text" placeholder="Search formula..." />
          <button className={s.simpleSearchBtn} type="submit"><i className="bi bi-search" /></button>
        </form>
      </section>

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
